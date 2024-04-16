import { CLIENT_DEFINITION, REGISTERED_DEVICE } from '../../config/clients';
import { IDeviceHandler } from '../interface';
import { LightSensor } from './sensor/light';
import { TemperatureSensor } from './sensor/temperature'; 
const { SENSOR } = CLIENT_DEFINITION;

export const devices: IDeviceHandler[] = [
    new LightSensor({
        clientId: REGISTERED_DEVICE.SIMULATED_LIGHT_SENSOR_1,
        subscribedTopics: SENSOR.LIGHT.SUBSCRIBES,
        publishedTopics: SENSOR.LIGHT.PUBLISHES,
    }),
    new TemperatureSensor({
        clientId: REGISTERED_DEVICE.SIMULATED_TEMPERATURE_SENSOR_1,
        subscribedTopics: SENSOR.TEMPERATURE.SUBSCRIBES,
        publishedTopics: SENSOR.TEMPERATURE.PUBLISHES,
    }),
];
