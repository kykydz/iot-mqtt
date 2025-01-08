import json
import os

def write_log(file_path, log_data):
    """
    Appends a JSON string to a file.

    :param file_path: The path to the file where the log will be written.
    :param log_data: The log data to write to the file.
    """
    try:
        os.makedirs(os.path.dirname(file_path), exist_ok=True)
        with open(file_path, 'a') as file:
            json.dump(log_data, file)
            file.write('\n')
    except Exception as e:
        print(f"An error occurred while writing the log: {e}")
