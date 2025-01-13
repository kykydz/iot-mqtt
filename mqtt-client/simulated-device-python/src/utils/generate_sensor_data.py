import json
import random
import time
from utils.payload_template import create_payload
from utils.write_log import write_log

from config.client import client_definition_load, SENSOR_ID, LOG_LOCATION


def simulate_sensor_data(client):
    client_definition = client_definition_load()
    mqtt_topic = client_definition['SENSOR']['TEMPERATURE']['PUBLISHES']
    min_value = client_definition['SENSOR']['TEMPERATURE']['METADATA']['SIMULATED_RANGE_OUTPUT_CELCIUS']['COLD'][0]
    max_value = client_definition['SENSOR']['TEMPERATURE']['METADATA']['SIMULATED_RANGE_OUTPUT_CELCIUS']['HOT'][1]

    while True:
        temperature = random.randint(min_value, max_value)
        payload = create_payload(temperature)
        for topic in mqtt_topic:
            print(topic)

            stringify_payload = json.dumps(payload)
            client.publish(topic, stringify_payload)

            log_data = f'{SENSOR_ID} - Topic is published to "{topic}": {stringify_payload}'
            write_log(LOG_LOCATION, log_data)

            print(log_data)
            time.sleep(3)
