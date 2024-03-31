import { uuid } from 'uuidv4';

export const DEFAULT_OPTION = {
	PROTOCOL: 'mqtt',
	HOST: process.env.MQTT_HOST || 'localhost',
	PORT: Number(process.env.MQTT_PORT) || 1883,
	BROKER_URL: process.env.BASE_URL || 'mqtt://localhost:1883',
	CONNECTION_TIMEOUT: Number(process.env.CONNECTION_TIMEOUT) || 4000,
	RECONNECT_PERIOD: Number(process.env.RECONNECT_PERIOD) || 1000,

	DEVICE_ID: uuid(),

	USERNAME: process.env.USERNAME,
	PASSWORD: process.env.PASSWORD,

	// TODO: give description for clean
	CLEAN: true,
};

export const CONTROLLER = {
	RASPI_1: {
		PUBLISH_TOPIC: '/pub/controller/data/processor',
		SUBSCRIBE_TOPIC: '/sub/controller/raspi/1',
	},
};

export const SENSOR = {
	LIGHT: {
		ID: 'SIMULATED-LIGHT-SENSOR-1',
		TOPIC_SUBSCRIPTIONS: [CONTROLLER.RASPI_1.SUBSCRIBE_TOPIC],
	},
};
