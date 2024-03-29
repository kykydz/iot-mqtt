import * as mqtt from 'mqtt';

// Define connection options interface (same as before)
interface MqttClientOptions {
	clientId: string;
	clean: boolean;
	connectTimeout: number;
	username: string;
	password: string;
	reconnectPeriod: number;
}

// Define published message interface (same as before)
interface PublishedMessage {
	temp: number;
	device_id: string;
}

// Define a client configuration interface
interface ClientConfig {
	clientId: string;
	username: string;
	password: string;
	subscribedTopic: string;
	publishedTopic: string;
	publishMessage?: PublishedMessage; // Optional publish message
	onMessage?: (topic: string, payload: Buffer) => void; // Optional callback for received messages
}

function createMqttClient(config: ClientConfig): mqtt.Client {
	const connectUrl = `mqtt://localhost:1883`; // Assuming localhost and port are constant
	const options: MqttClientOptions = {
		clientId: config.clientId,
		clean: true,
		connectTimeout: 4000,
		username: config.username,
		password: config.password,
		reconnectPeriod: 1000,
	};

	const client = mqtt.connect(connectUrl, options);

	client.on('connect', () => {
		console.log(`Connected ${config.clientId}`);

		client.subscribe([config.subscribedTopic], { qos: 2 }, () => {
			console.log(
				`Subscribed to topic '${config.subscribedTopic}' for client ${config.clientId}`
			);
		});

		if (config.publishMessage) {
			client.publish(
				config.publishedTopic,
				JSON.stringify(config.publishMessage),
				{ qos: 0, retain: false },
				(error) => {
					console.log(`${config.clientId} - Topic is published`);
					if (error) {
						console.error(error);
					}
				}
			);
		}
	});

	client.on('error', (error) => {
		console.error(`MQTT Error for ${config.clientId}:`, error);
	});

	client.on('message', (topic: string, payload: Buffer) => {
		if (config.onMessage) {
			// logic for light sensor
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
