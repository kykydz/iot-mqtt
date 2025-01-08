import json
import paho.mqtt.client as mqtt
import os

MQTT_HOST = os.getenv('BROKER_HOST', 'localhost')
MQTT_PORT = 1883
MQTT_TOPIC = '/device/sensor/data'
SENSOR_ID = 'SIMULATED-TEMPERATURE-SENSOR-1'
CLIENT_DEFINITION_PATH = '../client-definition.json'
LOG_LOCATION = 'logs/published_data.log'


def client_definition_load():
    try:
        with open(CLIENT_DEFINITION_PATH, "r") as file:
            data = json.load(file)
            return data
    except FileNotFoundError:
        print(f"File {CLIENT_DEFINITION_PATH} not found.")
        return None
    except json.JSONDecodeError:
        print(f"Error decoding JSON file {CLIENT_DEFINITION_PATH}.")
        return None


def on_connect(client, userdata, flags, rc):
    if rc == 0:
        print("Connected to MQTT broker")
    else:
        print(f"Failed to connect, return code {rc}")


def on_publish(client, userdata, mid):
    print(f"Message published with mid: {mid}")


def connect_mqtt_client():
    client_id = SENSOR_ID

    client = mqtt.Client(client_id)
    client.on_connect = on_connect
    client.on_publish = on_publish
    client.connect(MQTT_HOST, MQTT_PORT, 60)
    client.loop_start()
    return client
