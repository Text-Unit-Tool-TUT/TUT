import argparse
import numpy
from sentence_transformers import SentenceTransformer
import psycopg2
from psycopg2.sql import SQL, Identifier
from psycopg2.extras import Json, RealDictCursor
import os
import json
import traceback
from utils import get_pg, set_task_status

from sympy import true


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
            dataset_id = dataSet["id"]
            model_name = (
                dataSet["embeddingsModel"]
                if "embeddingsModel" in dataSet
                else "all-mpnet-base-v2"
            )
            set_task_status(
                connection,
                dataset_id,
                "taskEmbeddings",
                "running",
                "Loading/downloading model {} from HuggingFace".format(model_name),
            )
            model = SentenceTransformer(model_name)

            read_cursor.execute(
                SQL("SELECT count(*) FROM {} WHERE vector is null").format(
                    textUnit_table
                )
            )
            total = list(read_cursor)[0]["count"]

            set_task_status(
                connection,
                dataset_id,
                "taskEmbeddings",
                "running",
                "Found {} text units without vector".format(total),
            )

            read_cursor.execute(
                SQL("SELECT id,content FROM {} WHERE vector is null").format(
                    textUnit_table
                )
            )
            index = 0
            progressNote = "Compute vector {} on {}"
            for row in read_cursor:
                index += 1
                set_task_status(
                    connection,
                    dataset_id,
                    "taskEmbeddings",
                    "running",
                    progressNote.format(index, total),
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

            set_task_status(connection, dataset_id, "taskEmbeddings", "success", "")

            if total > 0:
                set_task_status(
                    connection, dataset_id, "taskReductionClustering", "outdated", ""
                )
                set_task_status(
                    connection, dataset_id, "taskIndexation", "outdated", ""
                )
                set_task_status(connection, dataset_id, "taskExport", "outdated", "")

    except Exception as e:
        traceback.print_exc()
        set_task_status(connection, dataset_id, "taskEmbeddings", "error", str(e))
    finally:
        connection.close()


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
