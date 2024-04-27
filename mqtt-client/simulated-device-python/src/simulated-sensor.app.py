from utils.generate_sensor_data import simulate_sensor_data
from config.client import connect_mqtt_client

if __name__ == "__main__":
    client = connect_mqtt_client()
    simulate_sensor_data(client)
