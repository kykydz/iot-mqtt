import { CLIENT_DEFINITION, REGISTERED_DEVICE } from '../../config/clients';
import { Controller } from '../controller/app';
import { IDeviceHandler } from '../interface';
import { LightSensor } from './sensor/light';

const { SENSOR, CONTROLLER } = CLIENT_DEFINITION;

export const devices: IDeviceHandler[] = [
	// ... Add more client configurations here
	new LightSensor({
		clientId: REGISTERED_DEVICE.SIMULATED_LIGHT_SENSOR_1,
		subscribedTopics: SENSOR.LIGHT.SUBSCRIBES,
		publishedTopics: SENSOR.LIGHT.PUBLISHES,
	}),
	new Controller({
		clientId: CONTROLLER.ID,
		subscribedTopics: CONTROLLER.INCOMING_MSG_TOPICS,
		publishedTopics: CONTROLLER.OUTGOING_MSG_TOPICS,
	}),
];
