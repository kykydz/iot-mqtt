import { IClientOptions } from 'mqtt/*';

interface IConnectionConfig extends IClientOptions {
	url: string;
	username?: string;
	password?: string;
}

// Define a client configuration interface
export interface IClientConfig extends IConnectionConfig {
	clientId: string;
	subscribedTopic: string;
	publishedTopic?: string;
	publishMessage?: PublishedMessage;
	onMessage?: (topic: string, payload: Buffer) => void;
}

export const DEFAULT_OPTION = {
	PROTOCOL: 'mqtt',
	HOST: process.env.MQTT_HOST || 'localhost',
	PORT: Number(process.env.MQTT_PORT) || 1883,
	BROKER_URL: process.env.BASE_URL || 'localhost',
	CONNECTION_TIMEOUT: 4000,
	RECONNECT_PERIOD: 1000,

	// TODO: give description for clean
	CLEAN: true,
};

// export const MqttConfig = (config: IClientConfig): IClientConfig => {
//     return {
//         url: config.url ?
//         // ...config,
//     }
// }

export class MqttConfiguration {
	private config: IClientConfig;

	constructor(config: IClientConfig) {
		this.config = config;

		this.config.clean = config.clean || true;
		this.config.connectTimeout =
			config.connectTimeout || DEFAULT_OPTION.CONNECTION_TIMEOUT;
		this.config.reconnectPeriod =
			config.reconnectPeriod || DEFAULT_OPTION.RECONNECT_PERIOD;

		this.config.clientId = config.clientId;
	}

	public getConfig() {
		return this.config;
	}
}
