import argparse
import numpy
from sentence_transformers import SentenceTransformer
import psycopg2
from psycopg2.sql import SQL, Identifier
from psycopg2.extras import Json, RealDictCursor
import os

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

    textUnit_table = Identifier(f"{dataSet_slug}_TextUnit")
    dataSet_table = Identifier("DataSet")
    if connection:
        with connection:
            with connection.cursor(
                cursor_factory=RealDictCursor
            ) as read_cursor, connection.cursor() as write_cursor:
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
                    SQL("SELECT id,content FROM {} WHERE vector is null").format(
                        textUnit_table
                    )
                )
                for row in read_cursor:
                    # TODO: print progression every w items?
                    print(row)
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
                        SQL("UPDATE {} SET vector=%s WHERE id=%s").format(
                            textUnit_table
                        ),
                        [Json(serialiazable_vector), row["id"]],
                    )
                print("done")
                write_cursor.execute(
                    SQL('UPDATE "DataSet" SET status=%s WHERE slug=%s'),
                    # EmbeddingsDone status is defined by a TypeScript enum as 30 number...
                    [30, dataSet_slug],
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
