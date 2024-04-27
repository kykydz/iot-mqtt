import json
import random
import time
from utils.payload_template import create_payload

from config.client import client_definition_load


def simulate_sensor_data(client):
    client_definition = client_definition_load()
    mqtt_topic = client_definition['SENSOR']['TEMPERATURE']['PUBLISHES']

    while True:
        temperature = random.randint(25, 35)
        payload = create_payload(temperature)
        for topic in mqtt_topic:
            print(topic)
            client.publish('/device/sensor/data', json.dumps(payload))
            print(f"Published sensor data: {payload}")
            time.sleep(3)
