import { IDevice } from '../interface';
import { BaseMQTTClient } from './base';
import { LightSensor } from './sensor/light';

export const CONTROLLER = {
    RASPI_1: {
        PUBLISH_TOPIC: '/pub/controller/raspi/1',
        SUBSCRIBE_TOPIC: '/pub/controller/raspi/1'
    }
}

export const SENSOR = {
    LIGHT: {
        ID: 'SIMULATED-LIGHT-SENSOR-1',
        TOPIC_SUBSCRIPTIONS: [
            CONTROLLER.RASPI_1.SUBSCRIBE_TOPIC
        ]
    }
}

export const devices: BaseMQTTClient[] = [
    // ... Add more client configurations here
    new LightSensor({
        clientId: SENSOR.LIGHT.ID,
        subscribedTopic: SENSOR.LIGHT.TOPIC_SUBSCRIPTIONS
    }),
];