import * as mqtt from 'mqtt';
import { DEV_1_PASSWORD } from '../../config/environment'; // Assuming DEV_1_PASSWORD is an environment variable
import { IPublishedMessage } from '../interface';

const protocol = 'mqtt';
const host = 'localhost';
const port = 1883;
const connectUrl = `${protocol}://${host}:${port}`;

const clientId = `simulated-sub-soc-1`;
const NAME = 'DEVICE_1';
const subscribedTopic = '/devices/soc1';
const publishedTopic = '/devices/soc2';

// Use a function to create connection options with default values
function createConnectionOptions(): mqtt.IClientOptions {
	return {
		clientId,
		clean: true,
		connectTimeout: 4000,
		username: NAME,
		password: DEV_1_PASSWORD,
		reconnectPeriod: 1000,
	};
}

const client = mqtt.connect(connectUrl, createConnectionOptions());

client.on('connect', () => {
	console.log('Connected ' + NAME);

	client.subscribe([subscribedTopic], { qos: 2 }, () => {
		console.log(`Subscribed to topic '${subscribedTopic}'`);
	});

	const message: IPublishedMessage = {
		temp: 31,
		device_id: NAME,
	};

	client.publish(
		publishedTopic,
		JSON.stringify(message),
		{ qos: 0, retain: false },
		(error) => {
			console.log('Topic is published');
			if (error) {
				console.error(error);
			}
		}
	);
});

client.on('error', (error) => {
	console.error('MQTT Error:', error);
});

client.on('message', (topic: string, payload: Buffer) => {
	console.log('Received Message:', topic, payload.toString());
});
