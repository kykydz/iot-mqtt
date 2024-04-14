import { CLIENT_DEFINITION, REGISTERED_DEVICE } from '../../config/clients';
import { IDeviceHandler } from '../interface';
import { LightSensor } from './sensor/light';

const { SENSOR } = CLIENT_DEFINITION;

export const devices: IDeviceHandler[] = [
	// ... Add more client configurations here
	new LightSensor({
		clientId: REGISTERED_DEVICE.SIMULATED_LIGHT_SENSOR_1,
		subscribedTopics: SENSOR.LIGHT.SUBSCRIBES,
		publishedTopics: SENSOR.LIGHT.PUBLISHES,
	}),
];
