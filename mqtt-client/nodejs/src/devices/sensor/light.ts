import { MqttClient } from 'mqtt/*';
import { BaseMQTTClient, IClientConfig } from '../base';
import { CONTROLLER, SENSOR } from '../config';

export class LightSensor extends BaseMQTTClient implements IDevice {
	constructor(config: IClientConfig) {
		super(config);
		this.config.handler = this.main;
		this.config.messageHandler = this.messageHandler;
	}

	public async main(): Promise<void> {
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
		const { clientId } = this.config;

		// publish data every second
		while (true) {
			// this just random number simulate lux
			const luminousity = Math.floor(Math.random() * 256);
			const timeStamp = new Date().toISOString();
			const payload = {
				luminousity,
				timeStamp
			};

			await this.pubishMessage(client, {
				deviceId: clientId,
				payload,
				topic: CONTROLLER.RASPI_1.PUBLISH_TOPIC
			});
			await this.delay(3000);
		}
	}
}