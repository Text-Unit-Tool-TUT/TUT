import argparse
import numpy
from sentence_transformers import SentenceTransformer
import psycopg2
from psycopg2.sql import SQL, Identifier
from psycopg2.extras import Json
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
    model = SentenceTransformer("all-mpnet-base-v2")

    table = Identifier(f"{dataSet_slug}_TextUnit")
    if connection:
        with connection:
            with connection.cursor() as read_cursor, connection.cursor() as write_cursor:
                read_cursor.execute(
                    SQL("SELECT id,content FROM {} WHERE vector is null").format(table)
                )
                for row in read_cursor:
                    # TODO: print progression every w items?

                    id, content = row
                    embeddings = model.encode(
                        content,
                        precision="binary",
                    )
                    serialiazable_vector = (
                        embeddings.tolist()
                        if isinstance(embeddings, numpy.ndarray)
                        else embeddings
                    )

                    write_cursor.execute(
                        SQL("UPDATE {} SET vector=%s WHERE id=%s").format(table),
                        [Json(serialiazable_vector), id],
                    )
                print("done")
                write_cursor.execute(
                    SQL('UPDATE "DataSet" SET status=%s WHERE slug=%s'),
                    ["embeddings_done", dataSet_slug],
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
