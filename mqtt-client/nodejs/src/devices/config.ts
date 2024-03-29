import { IDeviceHandler } from '../interface';
import { LightSensor } from './sensor/light';

export const CONTROLLER = {
    RASPI_1: {
        PUBLISH_TOPIC: '/pub/controller/data/processor',
        SUBSCRIBE_TOPIC: '/sub/controller/raspi/1'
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

export const devices: IDeviceHandler[] = [
    // ... Add more client configurations here
    new LightSensor({
        clientId: SENSOR.LIGHT.ID,
        subscribedTopics: SENSOR.LIGHT.TOPIC_SUBSCRIPTIONS,
        publishedTopics: [
            CONTROLLER.RASPI_1.PUBLISH_TOPIC
        ]
    }),
];