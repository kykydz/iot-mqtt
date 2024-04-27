import { CLIENT_DEFINITION } from '../config/clients';
import { Service } from './service';
import { IHandler } from '../interface';
const { CONTROLLER } = CLIENT_DEFINITION;

export const controllers: IHandler[] = [
	// ... Add more client configurations here
	new Service({
		clientId: CONTROLLER.ID,
		subscribedTopics: [CONTROLLER.INCOMING_MSG_TOPICS.SENSOR],
	}),
];
