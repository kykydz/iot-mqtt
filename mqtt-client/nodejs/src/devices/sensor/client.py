import paho.mqtt.client as mqtt
import json
import random
import time

# MQTT broker configuration
MQTT_HOST = 'localhost'
MQTT_PORT = 1883
MQTT_TOPIC = '/pub/controller/data/processor'

# Sensor data
SENSOR_ID = 'SIMULATED-LIGHT-SENSOR-1'

def on_connect(client, userdata, flags, rc):
    if rc == 0:
        print("Connected to MQTT broker")
    else:
        print(f"Failed to connect, return code {rc}")

def on_publish(client, userdata, mid):
    print(f"Message published with mid: {mid}")

def simulate_sensor_data():
    while True:
        luminosity = random.randint(0, 255)
        payload = {
            'luminosity': luminosity,
            'timeStamp': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())
        }
        client.publish(MQTT_TOPIC, json.dumps(payload))
        print(f"Published sensor data: {payload}")
        time.sleep(3)

# Create MQTT client instance
client = mqtt.Client(client_id=SENSOR_ID, callback_api_version=True)

# Set callback functions
client.on_connect = on_connect
client.on_publish = on_publish

# Connect to MQTT broker
client.connect(MQTT_HOST, MQTT_PORT, 60)

# Start the loop
client.loop_start()

# Simulate sensor data
simulate_sensor_data()