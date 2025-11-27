from csv import DictWriter
import os
import pickle
import numpy
import umap
import argparse
import hdbscan
from psycopg2.sql import SQL, Identifier
from psycopg2.extras import Json, RealDictCursor, execute_values
import umap.plot
import traceback
from utils import get_pg, set_task_status
from bokeh.plotting import save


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
                    set_task_status(
                        connection,
                        dataSet_id,
                        "taskReductionClustering",
                        "running",
                        "Starting embeddings reduction...",
                    )

                    #
                    # Get dataset
                    #
                    read_cursor.execute(
                        SQL("SELECT * FROM {} WHERE id=%s").format(dataSet_table),
                        [dataSet_id],
                    )
                    dataSet = list(read_cursor)[0]

                    #
                    # Get data from PG
                    #
                    set_task_status(
                        connection,
                        dataSet_id,
                        "taskReductionClustering",
                        "running",
                        "Retrieving data from database...",
                    )
                    textUnit_table = Identifier(f"{dataSet['slug']}_TextUnit")
                    read_cursor.execute(
                        SQL(
                            "SELECT id, vector FROM {} WHERE vector is not null"
                        ).format(textUnit_table)
                    )
                    textUnits = list(read_cursor)
                    vectors = [tu["vector"] for tu in textUnits]
                    embeddings_vectors = numpy.array(vectors, numpy.int8)


                    #
                    # Compute the reduction
                    #
                    set_task_status(
                        connection,
                        dataSet_id,
                        "taskReductionClustering",
                        "running",
                        "Computing reduction...",
                    )
                    reducer = umap.UMAP(
                        n_neighbors=dataSet["embeddingsUmapNNeighboors"],
                        min_dist=dataSet["embeddingsUmapMinDist"],
                        n_components=2,
                        metric=dataSet["embeddingsUmapMetric"],
                    )
                    mapper = reducer.fit(embeddings_vectors)
                    embeddings = mapper.embedding_


                    #
                    # Compute the clustering
                    #
                    set_task_status(
                        connection,
                        dataSet_id,
                        "taskReductionClustering",
                        "running",
                        "Computing clusters...",
                    )
                    clusterer = hdbscan.HDBSCAN(
                        min_cluster_size=dataSet["hdbscanMinClusterSize"],
                        min_samples=dataSet["hdbscanMinSamples"],
                        cluster_selection_epsilon=dataSet[
                            "hdbscanClusterSelectionEpsilon"
                        ],
                        cluster_selection_method=dataSet[
                            "hdbscanClusterSelectionMethod"
                        ],
                        # TODO: add prediction_data=True to be able to predict cluster for new point
                    ).fit(embeddings)

                    #
                    # Write the result in DB
                    #
                    set_task_status(
                        connection,
                        dataSet_id,
                        "taskReductionClustering",
                        "running",
                        "Writing result...",
                    )
                    for tu, embedding, cluster, cluster_probability in zip(
                        textUnits,
                        embeddings,
                        clusterer.labels_,
                        clusterer.probabilities_,
                    ):
                        tu["embedding"] = embedding.tolist()
                        tu["cluster"] = cluster.item()
                        tu["cluster_probability"] = cluster_probability.item()

                    execute_values(
                        write_cursor,
                        SQL(
                            """ 
                            UPDATE {} AS tu
                            SET 
                                embedding=data.embedding, 
                                cluster=data.cluster, 
                                "clusterProbability"=data.cluster_probability,
                                tags= tu.tags || data.tags
                            FROM (VALUES %s) AS data (id, embedding, cluster, cluster_probability, tags)
                            WHERE tu.id=data.id;
                            """
                        ).format(textUnit_table),
                        [
                            [
                                tu["id"],
                                Json(tu["embedding"]),
                                tu["cluster"],
                                tu["cluster_probability"],
                                Json(["cluster_{}".format(tu["cluster"])]),
                            ]
                            for tu in textUnits
                        ],
                        template="(%s, %s::jsonb, %s, %s, %s::jsonb)",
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

                    #
                    # Updating task status
                    #
                    set_task_status(
                        connection, dataSet_id, "taskReductionClustering", "success", ""
                    )
                    set_task_status(
                        connection, dataSet_id, "taskIndexation", "outdated", ""
                    )
                    set_task_status(
                        connection, dataSet_id, "taskExport", "outdated", ""
                    )

        except Exception as e:
            traceback.print_exc()
            set_task_status(
                connection, dataSet_id, "taskReductionClustering", "error", str(e)
            )
        finally:
            connection.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        prog="tut embeddings reduction",
        description="reduce embeddings for textunits of one dataset using UMAP",
    )
    parser.add_argument("dataset_id")
    args = parser.parse_args()
    reduce_dimensions(args.dataset_id)
