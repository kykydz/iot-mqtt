import mqtt from 'mqtt';

export interface ISensorData {
	type?: string;
	data?: number;
	timeStamp?: string;
}
export interface IPayload {
	topic?: string;
	payload?: ISensorData;
}
interface IMssgHandlerFunc {
	(topic: string, payload: ISensorData): void;
}

// IMPORTANT please only copy paste from "mqtt-client/mqtt-topic-route.json"
export const MQTT_ROUTE_CONFIG = {
	URL: 'mqtt://localhost:1883',
	ID: 'DASHBOARD-VIEW-CONTROL',
	PUBLISHES: ['/controller/dashboard/sensor/light'],
	SUBSCRIBES: ['/controller/dashboard/actuator/lamp'],
};

export const mqttConnect = (): mqtt.MqttClient => {
	const client = mqtt.connect(MQTT_ROUTE_CONFIG.URL, {
		protocol: 'mqtt',
		clientId: MQTT_ROUTE_CONFIG.ID,
	});

	return client;
};

export const onMqttConnectedHandler = (
	client: mqtt.MqttClient,
	mssgHandlerFunc: IMssgHandlerFunc
) => {
	console.log({ client });

	client.on('connect', () => {
		console.log('Connected to MQTT Broker');
		subscribeToTopic(client, mssgHandlerFunc);
	});

	client.on('error', (err) => {
		console.error('MQTT Error:', err);
	});
};

export const subscribeToTopic = (
	client: mqtt.MqttClient,
	mssgHandlerFunc: IMssgHandlerFunc
) => {
	MQTT_ROUTE_CONFIG.SUBSCRIBES.forEach((topic) => {
		client.subscribe(topic);
		console.log('subscribed to topic ', topic);
	});
	client.on('message', (topic: string, payload: Buffer) => {
		const jsonPayload = JSON.parse(payload.toString());
		mssgHandlerFunc(topic, jsonPayload);
	});
};

export const publishToTopic = (client: mqtt.MqttClient, message: object) => {
	const payload = JSON.stringify(message);
	MQTT_ROUTE_CONFIG.PUBLISHES.forEach((topic) => {
		client.publish(topic, payload);
		console.log('published to topic ', topic);
	});
};
