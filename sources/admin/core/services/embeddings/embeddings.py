import argparse
import numpy
from sentence_transformers import SentenceTransformer
import psycopg2
from psycopg2.sql import SQL, Identifier
from psycopg2.extras import Json, RealDictCursor
import traceback
from utils import get_pg, set_task_status
import os

# LLM imports
from llama_index.core import Document
from llama_index.core.schema import MetadataMode
from llama_index.core.node_parser import SentenceSplitter
from llama_index.core.ingestion import IngestionPipeline
from llama_index.embeddings.ollama import OllamaEmbedding
from llama_index.core.vector_stores.utils import (
    node_to_metadata_dict,
)

def generate_embeddings(dataSet_slug):
    connection = get_pg()
    
    try:
        textUnit_table = Identifier(f"{dataSet_slug}_TextUnit")
        dataSet_table = Identifier("DataSet")
        if connection:
            read_cursor = connection.cursor(cursor_factory=RealDictCursor)
            write_cursor = connection.cursor()
            
            #
            # Get dataset
            #
            read_cursor.execute(
                SQL("SELECT * FROM {} WHERE slug=%s").format(dataSet_table),
                [dataSet_slug],
            )
            dataSet = list(read_cursor)[0]
            dataset_id = dataSet["id"]
            
            #
            # Get number of document to index
            #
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
            
            #
            # Prepare indexing each document
            # 
            index = 0
            progressNote = "Compute vector {} on {}"
            read_cursor.execute(
                SQL("SELECT id,content FROM {} WHERE vector is null").format(
                    textUnit_table
                )
            )
            
            #
            # Embedding model 
            #
            set_task_status(
                connection,
                dataset_id,
                "taskEmbeddings",
                "running",
                "Loading embeddings model",
            )
            
            rag_enabled = model_name = (
                dataSet["ragFeature"]
                if "ragFeature" in dataSet
                else False
            )
            
            #
            # RAG EMBEDDINGS
            #
            if rag_enabled:
                embed_model = OllamaEmbedding(
                    model_name=os.environ["OLLAMA_MODEL"],
                    base_url=os.environ["OLLAMA_URL"],
                )
                
                #
                # Create Llama pipeline
                #
                set_task_status(
                    connection,
                    dataset_id,
                    "taskEmbeddings",
                    "running",
                    "Create embeddings pipeline",
                )
                pipeline = IngestionPipeline(
                    transformations=[
                        SentenceSplitter(chunk_size=350, chunk_overlap=50),
                        embed_model,
                    ],
                )
                #
                # Index each document
                #
                for row in read_cursor:
                    index += 1
                    set_task_status(
                        connection,
                        dataset_id,
                        "taskEmbeddings",
                        "running",
                        progressNote.format(index, total),
                    )
                    
                    # Compute vectors
                    result = pipeline.run(documents=[Document(text=row["content"], metadata={"id": row["id"]})])
                    nodes = []
                    for node in result:
                        nodes.append({
                            "id": node.node_id,
                            "content": node.get_content(metadata_mode=MetadataMode.NONE),
                            "metadata": node_to_metadata_dict(node, remove_text=True),
                            "vector": node.get_embedding()
                        })
                    vector_list = list(map(lambda n: n["vector"], nodes))
                    mean_vector = numpy.mean(vector_list, axis=0).tolist()  
                    # Write it into PG
                    write_cursor.execute(
                        SQL("UPDATE {} SET vector_nodes=%s, vector=%s WHERE id=%s").format(textUnit_table),
                        [Json(nodes), Json(mean_vector), row["id"]],
                    )
                
            else:
                #
                # HUGGING FACE EMBEDDINGS
                #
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
                
                #
                # Index each document
                #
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
