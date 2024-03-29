import * as mqtt from 'mqtt';
import { promisify } from 'util'; // For promisifying callback-based functions
import { IClientConfig, MqttConfiguration } from '../../../config/clients';

interface IMQTTClient {}

export class MQTTClient {
	private config: IClientConfig;

	constructor(config: IClientConfig) {
		this.config = new MqttConfiguration(config).getConfig();
	}
}

async function createMqttClient(config: IClientConfig): Promise<mqtt.Client> {
	const connectUrl = config.url;
	const options: MqttClientOptions = {
		clientId: config.clientId,
		clean: true,
		connectTimeout: 4000,
		username: config.username,
		password: config.password,
		reconnectPeriod: 1000,
	};
	const;

	const client = await mqtt.connectAsync(connectUrl, options);
	console.log(`Connected ${config.clientId}`);

	await client.subscribeAsync([config.subscribedTopic], { qos: 2 });
	console.log(
		`Subscribed to topic '${config.subscribedTopic}' for client ${config.clientId}`
	);

	if (config.publishMessage) {
		await client.publishAsync(
			config.publishedTopic,
			JSON.stringify(config.publishMessage),
			{ qos: 0, retain: false }
		);
		console.log(`${config.clientId} - Topic is published`);
	}

	client.on('error', (error) => {
		console.error(`MQTT Error for ${config.clientId}:`, error);
	});

	client.on('message', (topic: string, payload: Buffer) => {
		if (config.onMessage) {
			config.onMessage(topic, payload);
		} else {
			console.log(
				`Received Message for ${config.clientId}:`,
				topic,
				payload.toString()
			);
		}
	});

	return client;
}
