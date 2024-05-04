from utils.generate_sensor_data import simulate_sensor_data
from config.client import connect_mqtt_client
from config.client import SENSOR_ID

if __name__ == "__main__":
    print("Python Simulated Temperature Sensor is Started")
    print("Device ID: ", SENSOR_ID)
    client = connect_mqtt_client()
    simulate_sensor_data(client)
