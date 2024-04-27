import mqtt, { connectAsync, MqttClient, IClientOptions } from 'mqtt';
import { DEFAULT_OPTION, CLIENT_DEFINITION } from '../config/clients';
import { IPayload, IPublishedMessage } from '../interface';

const { MESSAGE_PAYLOAD_CONVENTION } = CLIENT_DEFINITION;

export interface IConnectionConfig extends IClientOptions {
	url?: string;
	username?: string;
	password?: string;
}

export interface IClientConfig extends IConnectionConfig {
	clientId: string;
	subscribedTopics?: string[];
	publishedTopics?: string[];
	messageHandler?: (topic: string, payload: IPayload) => Promise<void>;
	handler?: () => Promise<void> | any;
	client?: mqtt.MqttClient;
	baseClient?: any;
}

interface IBaseMQTTClient {
	createMqttClient(): Promise<MqttClient>;
}

export class BaseMQTTClient implements IBaseMQTTClient {
	protected config: IClientConfig;

	constructor(config: IClientConfig) {
		this.config = {
			username: config.username ?? DEFAULT_OPTION.USERNAME,
			password: config.password ?? DEFAULT_OPTION.PASSWORD,
			url: config.url ?? DEFAULT_OPTION.BROKER_URL,
			clean: config.clean ?? true,
			connectTimeout:
				config.connectTimeout ?? DEFAULT_OPTION.CONNECTION_TIMEOUT,
			reconnectPeriod:
				config.reconnectPeriod ?? DEFAULT_OPTION.RECONNECT_PERIOD,
			clientId: config.clientId ?? DEFAULT_OPTION.DEVICE_ID,
			publishedTopics: config.publishedTopics,
			subscribedTopics: config.subscribedTopics,
			handler: config.handler,
			messageHandler: config.messageHandler,
			client: null,
			baseClient: null,
		};

		console.log(this);
	}

	public setBaseClient(baseClient) {
		this.config.baseClient = baseClient;
	}
	public getBaseClinet() {
		return this.config.baseClient;
	}

	public setClient(client: mqtt.MqttClient) {
		this.config.client = client;
	}

	public getConfig(): IClientConfig {
		return this.config;
	}

	public setConfig(config: IClientConfig) {
		this.config = config;
	}

	private async _init(): Promise<MqttClient> {
		const {
			url,
			clientId,
			clean,
			connectTimeout,
			username,
			password,
			reconnectPeriod,
		} = this.config;

		const options: Partial<IClientConfig> = {
			clientId,
			clean,
			connectTimeout,
			username,
			password,
			reconnectPeriod,
		};

		try {
			const client = await connectAsync(url, options);
			console.log(`Connected ${clientId}`);
			return client;
		} catch (error) {
			console.log(
				`Unable to create connection ${url} Please make sure MQTT broker is running.`,
				error
			);
			throw error;
		}
	}

	public async createMqttClient(): Promise<MqttClient> {
		const { clientId, messageHandler } = this.config;

		const client = await this._init();

		try {
			client.on('error', (error) => {
				console.error(`MQTT Error for ${clientId}:`, error);
			});

			client.on('message', async (topic: string, payload: Buffer) => {
				const JSONPayload = JSON.parse(payload.toString());
				if (messageHandler) {
					await this.messageHandler(topic, JSONPayload);
				} else {
					console.log(
						`Received Message for ${clientId}:`,
						topic,
						payload.toString()
					);
				}
			});
		} catch (error) {
			console.error(`Error during MQTT operation for ${clientId}:`, error);
		}

		return client;
	}

	public async subscribeTopic(client: MqttClient) {
		const { clientId, subscribedTopics } = this.config;

		if (subscribedTopics.length < 1) {
			console.log('Nothing to be subscribed for. All good.');
			return;
		}

		try {
			await client.subscribeAsync(subscribedTopics, { qos: 2 });
			console.log(
				`Subscribed to topic '${subscribedTopics}' for client ${clientId}`
			);
		} catch (error) {
			console.log(`Unable to subscribe to : ${subscribedTopics}`);
			throw error;
		}
	}

	public async pubishMessage(
		publishMessage: IPublishedMessage,
		mqttClient?: MqttClient
	) {
		const { clientId, publishedTopics, client } = this.config;

		const availableClient = client ? client : mqttClient;

		const topics = publishedTopics ? publishedTopics : publishMessage.topic;

		try {
			if (publishMessage) {
				for (const publishedTopic of topics) {
					const cleanPayload = this.messageBuilder({
						clientId,
						type: publishMessage.payload.type,
						value: publishMessage.payload.value,
						timestamp: publishMessage.payload.timestamp,
					});

					const stringPayload = JSON.stringify(cleanPayload);
					await availableClient.publishAsync(publishedTopic, stringPayload, {
						qos: 0,
						retain: false,
					});
					console.log(
						`${clientId} - Topic is published to "${publishedTopic}": ${stringPayload}`
					);
				}
			}
		} catch (error) {
			console.log(`Unable to publish : ${publishMessage}`);
			throw error;
		}
	}

	public async messageHandler(topic: string, payload: IPayload): Promise<void> {
		return await this.config.messageHandler(topic, payload);
	}

	public async handlerFunc(): Promise<void> {
		return await this.config.handler();
	}

	public async delay(milisecond: number): Promise<void> {
		return new Promise((resolve) => {
			setTimeout(resolve, milisecond);
		});
	}

	public messageBuilder(payload: IPayload) {
		return {
			[MESSAGE_PAYLOAD_CONVENTION.CLIENT_ID]: payload.clientId,
			[MESSAGE_PAYLOAD_CONVENTION.TYPE]: payload.type,
			[MESSAGE_PAYLOAD_CONVENTION.VALUE]: payload.value,
			[MESSAGE_PAYLOAD_CONVENTION.TIMESTAMP]: payload.timestamp,
		};
	}
}
