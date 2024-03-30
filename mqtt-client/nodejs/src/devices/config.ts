import { CONTROLLER, SENSOR } from '../../config/clients';
import { IDeviceHandler } from '../interface';
import { LightSensor } from './sensor/light';

export const devices: IDeviceHandler[] = [
	// ... Add more client configurations here
	new LightSensor({
		clientId: SENSOR.LIGHT.ID,
		subscribedTopics: SENSOR.LIGHT.TOPIC_SUBSCRIPTIONS,
		publishedTopics: [CONTROLLER.RASPI_1.PUBLISH_TOPIC],
	}),
];
