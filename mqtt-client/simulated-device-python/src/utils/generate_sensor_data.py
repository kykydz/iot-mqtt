import json
import random
import time
from utils.payload_template import create_payload

from config.client import MQTT_TOPIC


def simulate_sensor_data(client):
    while True:
        temperature = random.randint(25, 35)
        payload = create_payload(temperature)
        client.publish(MQTT_TOPIC, json.dumps(payload))
        print(f"Published sensor data: {payload}")
        time.sleep(3)
