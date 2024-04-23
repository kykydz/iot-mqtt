import time
from config.client import SENSOR_ID


def create_payload(temperature):
    payload = {
        'type': 'TEMPERATURE',
        'value': temperature,
        'timestamp': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
        'client_id': SENSOR_ID
    }
    return payload
