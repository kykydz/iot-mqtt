import { MqttClient } from 'mqtt/*';
import { BaseMQTTClient, IClientConfig } from '../base';

export class LightSensor extends BaseMQTTClient {
	constructor(config: IClientConfig) {
		super(config);
	}

	public async run() {
		// assign message handler;
		this.config.messageHandler = this.messageHandler;

		// connect to config
		const client = await this.createMqttClient();

		// subscribe to topic
		await this.subscribeTopic(client);

		// do something for sensor infinite
		await this.gatherSensorData(client);
	}

	public static async messageHandler(topic: string, payload: string): Promise<void> {
		console.log(`Client 1 - Received message on ${topic}:`, payload.toString());
	}

	private async gatherSensorData(client: MqttClient): Promise<never> {
		const { clientId, publishedTopic } = this.config;

		// publish data every second
		while (true) {
			// this just random number simulate lux
			const luminousity = Math.floor(Math.random() * 256);
			const timeStamp = new Date().toISOString();
			const payload = {
				luminousity,
				timeStamp
			};

			await this.pubishTopic(client, {
				deviceId: clientId,
				payload,
				topic: publishedTopic
			});
			await this.delay(3000);
		}
	}
}