from csv import DictWriter
import os
import pickle
import numpy
import psycopg2
import umap
import argparse
import hdbscan
from psycopg2.sql import SQL, Identifier
from psycopg2.extras import Json, RealDictCursor, execute_values
import umap.plot
import json
import traceback

def get_pg():
    # Establish a database connection
    try:
        connection = psycopg2.connect(os.environ["POSTGRES_URL"])
        connection.autocommit = True
        print("Connected to the database!")
        return connection
    except Exception as e:
        print(f"Error connecting to the database: {e}")


def reduce_dimensions(dataSet_id):

    data_folder = os.environ["DATA_FOLDER"] if "DATA_FOLDER" in os.environ else "./data"

    if not dataSet_id:
        raise Exception("a dataSet slug is mandatory")
    connection = get_pg()
    dataSet_table = Identifier("DataSet")
    if connection:
        try:
            with connection:
                with connection.cursor(
                    cursor_factory=RealDictCursor
                ) as read_cursor, connection.cursor() as write_cursor:
                    # get DataSet configuration
                    read_cursor.execute(
                        SQL("SELECT * FROM {} WHERE id=%s").format(dataSet_table),
                        [dataSet_id],
                    )

                    dataSet = list(read_cursor)[0]

                    print("Starting...")
                    write_cursor.execute(
                        SQL('UPDATE "DataSet" SET "taskReductionClustering"=%s, "taskLogs" = jsonb_set("taskLogs", \'{taskReductionClustering}\', to_jsonb(%s::text), true) WHERE id=%s'),
                        [
                            "running", 
                            '{{"status": "running", "data": {} }}'.format(json.dumps("Starting embeddings reduction...")),
                            dataSet_id
                        ]
                    )
                    
                    textUnit_table = Identifier(f"{dataSet['slug']}_TextUnit")
                    # TODO load existing reducer form disk ?
                    reducer = umap.UMAP(
                        n_neighbors=dataSet["embeddingsUmapNNeighboors"],
                        min_dist=dataSet["embeddingsUmapMinDist"],
                        n_components=2,
                        metric=dataSet["embeddingsUmapMetric"],
                    )

                    print("Retrieving data from database...")
                    write_cursor.execute(
                        SQL('UPDATE "DataSet" SET "taskReductionClustering"=%s, "taskLogs" = jsonb_set("taskLogs", \'{taskReductionClustering}\', to_jsonb(%s::text), true) WHERE id=%s'),
                        [
                            "running", 
                            '{{"status": "running", "data": {} }}'.format(json.dumps("Retrieving data from database...")),
                            dataSet_id
                        ]
                    )
                    read_cursor.execute(
                        SQL("SELECT id, vector FROM {} WHERE vector is not null").format(
                            textUnit_table
                        )
                    )
                    textUnits = list(read_cursor)
                    vectors = [tu["vector"] for tu in textUnits]
                    embeddings_vectors = numpy.array(vectors, numpy.int8)

                    print("Computing reduction...")
                    write_cursor.execute(
                        SQL('UPDATE "DataSet" SET "taskReductionClustering"=%s, "taskLogs" = jsonb_set("taskLogs", \'{taskReductionClustering}\', to_jsonb(%s::text), true) WHERE id=%s'),
                        [
                            "running", 
                            '{{"status": "running", "data": {} }}'.format(json.dumps("Computing reduction...")),
                            dataSet_id
                        ]
                    )
                    mapper = reducer.fit(embeddings_vectors)

                    embeddings = mapper.embedding_
                    
                    write_cursor.execute(
                        SQL('UPDATE "DataSet" SET "taskReductionClustering"=%s, "taskLogs" = jsonb_set("taskLogs", \'{taskReductionClustering}\', to_jsonb(%s::text), true) WHERE id=%s'),
                        [
                            "running", 
                            '{{"status": "running", "data": {} }}'.format(json.dumps("Computing clusters...")),
                            dataSet_id
                        ]
                    )
                    clusterer = hdbscan.HDBSCAN(
                        min_cluster_size=dataSet["hdbscanMinClusterSize"],
                        min_samples=dataSet["hdbscanMinSamples"],
                        cluster_selection_epsilon=dataSet["hdbscanClusterSelectionEpsilon"],
                        cluster_selection_method=dataSet["hdbscanClusterSelectionMethod"],
                        # TODO: add prediction_data=True to be able to predict cluster for new point
                    ).fit(embeddings)

                    print("Writing result...")
                    write_cursor.execute(
                        SQL('UPDATE "DataSet" SET "taskReductionClustering"=%s, "taskLogs" = jsonb_set("taskLogs", \'{taskReductionClustering}\', to_jsonb(%s::text), true) WHERE id=%s'),
                        [
                            "running", 
                            '{{"status": "running", "data": {} }}'.format(json.dumps("Writing result...")),
                            dataSet_id
                        ]
                    )
                    for tu, embedding, cluster, cluster_probability in zip(
                        textUnits, embeddings, clusterer.labels_, clusterer.probabilities_
                    ):
                        tu["embedding"] = embedding.tolist()
                        tu["cluster"] = cluster.item()
                        tu["cluster_probability"] = cluster_probability.item()

                    execute_values(
                        write_cursor,
                        SQL(
                            """ 
                            UPDATE {} AS tu
                            SET embedding=data.embedding, cluster=data.cluster, "clusterProbability"=data.cluster_probability
                            FROM (VALUES %s) AS data (id, embedding, cluster, cluster_probability)
                            WHERE tu.id=data.id;
                            """
                        ).format(textUnit_table),
                        [
                            [
                                tu["id"],
                                Json(tu["embedding"]),
                                tu["cluster"],
                                tu["cluster_probability"],
                            ]
                            for tu in textUnits
                        ],
                        template="(%s, %s::jsonb, %s, %s)",
                    )

                    os.makedirs(f"{data_folder}/file/{dataSet_id}", exist_ok=True)
                    os.makedirs(f"{data_folder}/media/{dataSet_id}", exist_ok=True)

                    # store positions + clusters for client
                    # /!\ filename reused in server textunits controller to serve it to client
                    with open(
                        f"{data_folder}/file/{dataSet_id}/textUnitsPositions.csv", "w"
                    ) as f:
                        csvPositions = DictWriter(f, ["id", "x", "y", "cluster"])
                        csvPositions.writeheader()
                        csvPositions.writerows(
                            (
                                {
                                    "id": tu["id"],
                                    # reduce position precisions to reduce payload size
                                    "x": "%.3f" % float(tu["embedding"][0]),
                                    "y": "%.3f" % float(tu["embedding"][1]),
                                    "cluster": tu["cluster"],
                                }
                                for tu in textUnits
                            )
                        )

                    # store model
                    pickle.dump(
                        reducer,
                        open(
                            f"{data_folder}/file/{dataSet_id}/umap.bin",
                            "wb",
                        ),
                    )

                    # store temporary model exploration
                    umap.plot.output_file(
                        f"{data_folder}/media/{dataSet_id}/umap_plot.html"
                    )
                    p = umap.plot.interactive(mapper, clusterer.labels_)
                    umap.plot.show(p)

                    print("Success!")
                    write_cursor.execute(
                        SQL('UPDATE "DataSet" SET "taskReductionClustering" = %s, "taskLogs" = jsonb_set("taskLogs", \'{taskReductionClustering}\', to_jsonb(%s::text), true) WHERE id=%s'),
                        ["success",  '{"status": "success", "data": "" }', dataSet_id]
                    )
                    write_cursor.execute(
                        SQL('UPDATE "DataSet" SET "taskIndexation" = %s WHERE id=%s'),
                        ["outdated", dataSet_id]
                    )
        except Exception as e:
            errorLog = '{{}"status": "error", "data": {} }}'
            traceback.print_exc()
            write_cursor.execute(
                SQL('UPDATE "DataSet" SET "taskReductionClustering" = %s, "taskLogs" = jsonb_set("taskLogs", \'{taskReductionClustering}\', to_jsonb(%s::text), true) WHERE id=%s'),
                ["error",  errorLog.format( json.dumps(str(e))), dataSet_id]
            )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        prog="tut embeddings reduction",
        description="reduce embeddings for textunits of one dataset using UMAP",
    )
    parser.add_argument("dataset_id")
    args = parser.parse_args()
    reduce_dimensions(args.dataset_id)
