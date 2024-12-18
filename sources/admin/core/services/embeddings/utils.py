import os
import psycopg2
from psycopg2.sql import SQL, Identifier
from psycopg2.extras import RealDictCursor
import json


def get_pg():
    # Establish a database connection
    try:
        connection = psycopg2.connect(os.environ["POSTGRES_URL"])
        connection.autocommit = True
        print("Connected to the database!")
        return connection
    except Exception as e:
        print(f"Error connecting to the database: {e}")


def set_task_status(connection, dataset_id, task_id, status, data):
    log_entry = '{{"status": "{status}", "data": {data} }}'.format(
        status=status, data=json.dumps(data)
    )
    print(log_entry)

    if status == "outdated":
        read_cursor = connection.cursor(cursor_factory=RealDictCursor)
        read_cursor.execute(
            SQL('SELECT * FROM "DataSet" WHERE id=%s LIMIT 1'), [dataset_id]
        )
        current_state = read_cursor.fetchone().get(task_id)
        print(current_state)
        # if futur status is "outdated" but current one is unknown, we do nothing
        if not current_state or current_state == "unknown":
            return None

    # task state update
    write_cursor = connection.cursor()
    sql = SQL(
        'UPDATE "DataSet" SET "{task_id}"=%s, "taskLogs" = jsonb_set("taskLogs", \'{{{task_id}}}\', to_jsonb(%s::text), true) WHERE id=%s'.format(
            task_id=task_id
        )
    )
    write_cursor.execute(sql, [status, log_entry, dataset_id])
