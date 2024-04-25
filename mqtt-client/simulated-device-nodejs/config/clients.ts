import { uuid } from 'uuidv4';
import * as fs from 'fs';
import { IClientDefinition } from '../src/interface';

export const CLIENT_DEFINITION = JSON.parse(
	fs.readFileSync('../../mqtt-client/client-definition.json', {
		encoding: 'utf-8',
	})
) as IClientDefinition;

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

export const REGISTERED_DEVICE = {
	SIMULATED_LIGHT_SENSOR_1: 'SIMULATED_LIGHT_SENSOR_1',
	SIMULATED_TEMPERATURE_SENSOR_1: 'SIMULATED_TEMPERATURE_SENSOR_1',
};
