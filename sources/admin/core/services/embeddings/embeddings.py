import argparse
import numpy
from sentence_transformers import SentenceTransformer
import psycopg2
from psycopg2.sql import SQL, Identifier
from psycopg2.extras import Json, RealDictCursor
import os
import json
import traceback

from sympy import true

def get_pg():
    # Establish a database connection
    try:
        connection = psycopg2.connect(os.environ["POSTGRES_URL"])
        connection.autocommit = true
        print("Connected to the database!")
        return connection
    except Exception as e:
        print(f"Error connecting to the database: {e}")


def generate_embeddings(dataSet_slug):
    connection = get_pg()
    try:
        textUnit_table = Identifier(f"{dataSet_slug}_TextUnit")
        dataSet_table = Identifier("DataSet")
        if connection:
            read_cursor = connection.cursor(cursor_factory=RealDictCursor)
            write_cursor = connection.cursor()
            read_cursor.execute(
                SQL("SELECT * FROM {} WHERE slug=%s").format(dataSet_table),
                [dataSet_slug],
            )

            dataSet = list(read_cursor)[0]
            model = SentenceTransformer(
                dataSet["embeddingsModel"]
                if "embeddingsModel" in dataSet
                else "all-mpnet-base-v2"
            )

            read_cursor.execute(
                SQL("SELECT count(*) FROM {} WHERE vector is null").format(textUnit_table)
            )
            total = list(read_cursor)[0]["count"]

            print("Found {} text units without vector".format(total))
            write_cursor.execute(
                    SQL('UPDATE "DataSet" SET "taskEmbeddings"=%s, "taskLogs" = jsonb_set("taskLogs", \'{taskEmbeddings}\', to_jsonb(%s::text), true) WHERE slug=%s'),
                    [
                        "running", 
                        '{{"status": "running", "data": {} }}'.format(json.dumps("Found {} text units without vector".format(total))),
                        dataSet_slug
                    ]
                )
            
            read_cursor.execute(
                SQL("SELECT id,content FROM {} WHERE vector is null").format(textUnit_table)
            )
            index = 0;
            progressNote = "Compute vector {} on {}"
            for row in read_cursor:
                index += 1
                print(progressNote.format(index, total))
                write_cursor.execute(
                    SQL('UPDATE "DataSet" SET "taskEmbeddings"=%s, "taskLogs" = jsonb_set("taskLogs", \'{taskEmbeddings}\', to_jsonb(%s::text), true) WHERE slug=%s'),
                    [
                        "running", 
                        '{{"status": "running", "data": {} }}'.format(json.dumps(progressNote.format(index, total))),
                        dataSet_slug
                    ]
                )
                
                embeddings = model.encode(
                    row["content"],
                    precision="binary",
                )
                serialiazable_vector = (
                    embeddings.tolist()
                    if isinstance(embeddings, numpy.ndarray)
                    else embeddings
                )

                write_cursor.execute(
                    SQL("UPDATE {} SET vector=%s WHERE id=%s").format(textUnit_table),
                    [Json(serialiazable_vector), row["id"]],
                )
            
            print("Success!")
            write_cursor.execute(
                SQL('UPDATE "DataSet" SET "taskEmbeddings" = %s, "taskLogs" = jsonb_set("taskLogs", \'{taskEmbeddings}\', to_jsonb(%s::text), true) WHERE slug=%s'),
                ["success",  '{"status": "success", "data": "" }', dataSet_slug]
            )
            if total > 0:
                write_cursor.execute(
                    SQL('UPDATE "DataSet" SET "taskReductionClustering" = %s WHERE slug=%s'),
                    ["outdated",   dataSet_slug]
                )
                write_cursor.execute(
                    SQL('UPDATE "DataSet" SET "taskIndexation" = %s WHERE slug=%s'),
                    ["outdated",   dataSet_slug]
                )
    except Exception as e:
        errorLog = '{{}"status": "error", "data": {} }}'
        traceback.print_exc()
        write_cursor.execute(
            SQL('UPDATE "DataSet" SET "taskEmbeddings" = %s, "taskLogs" = jsonb_set("taskLogs", \'{taskEmbeddings}\', to_jsonb(%s::text), true) WHERE slug=%s'),
            ["error",  errorLog.format( json.dumps(str(e))), dataSet_slug]
        )



if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        prog="tut embeddings",
        description="generate embeddings for textunits of one dataset",
    )
    parser.add_argument("dataset_slug")
    args = parser.parse_args()
    generate_embeddings(args.dataset_slug)
    # TODO: change dataset status + trigger indexing
    # solution 1: use GQL
    # solution 2: create an index all bash script and start it with pm2
