import { MqttClient } from 'mqtt/*';
import { IDeviceHandler } from '../../interface';
import { BaseMQTTClient, IClientConfig } from '../base';

export class LightSensor implements IDeviceHandler {
	private config: IClientConfig;
	private baseClient: BaseMQTTClient;

	constructor(config: IClientConfig) {
		this.baseClient = new BaseMQTTClient({
			...config,
			handler: this.handler,
			messageHandler: this.messageHandler
		});
		this.config = this.baseClient.getConfig();
	}

	public async handler(): Promise<void> {
		console.log('Starting Light Sensor Device');
		// connect to config
		const client = await this.baseClient.createMqttClient();

		// subscribe to topic
		await this.baseClient.subscribeTopic(client);

		// do something for sensor infinite
		await this.gatherSensorData(client);
	}

	public async messageHandler(topic: string, payload: JSON): Promise<void> {
		console.log(`Client 1 - Received message on ${topic}: ${payload}`);
	}

	private async gatherSensorData(client: MqttClient): Promise<never> {
		const { clientId, publishedTopics } = this.config;

		// publish data every second
		while (true) {
			// this just random number simulate lux
			const luminousity = Math.floor(Math.random() * 256);
			const payload = {
				luminousity,
				timeStamp: new Date().toISOString()
			};

			await this.baseClient.pubishMessage(client, {
				deviceId: clientId,
				payload,
				topic: publishedTopics
			});
			await this.baseClient.delay(3000);
		}
	}
}