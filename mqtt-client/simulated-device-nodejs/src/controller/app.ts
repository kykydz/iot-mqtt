import { MqttClient } from 'mqtt/*';
import { IDeviceHandler, IMessage, IPayload } from '../interface';
import { BaseMQTTClient, IClientConfig } from '../devices/base';
import { CLIENT_DEFINITION } from '../../config/clients';

const { CONTROLLER, SENSOR, DASHBOARD } = CLIENT_DEFINITION;

export class Controller implements IDeviceHandler {
	private config: IClientConfig;
	private baseClient: BaseMQTTClient;

	constructor(config: IClientConfig) {
		this.baseClient = new BaseMQTTClient({
			...config,
			handler: this.handler,
			messageHandler: this.messageHandler,
		});
		this.config = this.baseClient.getConfig();
	}

	public async handler(): Promise<void> {
		console.log('Starting Controller');
		// connect to config
		const client = await this.baseClient.createMqttClient();

		// set client in config
		this.baseClient.setClient(client);

		// subscribe to topic
		await this.baseClient.subscribeTopic(client);
	}

	public async messageHandler(topic: string, payload: IPayload): Promise<void> {
		const { publishedTopics } = this.config;

		console.log(`Received message on ${topic}: ${payload}`);

		let record;
		switch (topic) {
			case DASHBOARD.SUBSCRIBES.SENSOR:
				record = payload;
				break;
			case DASHBOARD.SUBSCRIBES.ACTUATOR.LAMP:
			case DASHBOARD.SUBSCRIBES.ACTUATOR.AC:
				record = payload;
				break;
			default:
				break;
		}

		await this.baseClient.pubishMessage({
			payload,
			topic: publishedTopics,
		});
	}
}
