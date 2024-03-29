import { connectAsync, MqttClient, IClientOptions } from 'mqtt';
import { DEFAULT_OPTION } from '../../config/clients';
import { IPublishedMessage } from '../interface';

export interface IConnectionConfig extends IClientOptions {
    url?: string;
    username?: string;
    password?: string;
}

export interface IClientConfig extends IConnectionConfig {
    clientId: string;
    subscribedTopics?: string[];
    publishedTopics?: string[];
    messageHandler?: (topic: string, payload: JSON) => Promise<void>;
    handler?: () => Promise<void> | any;
}

interface IBaseMQTTClient {
    createMqttClient(): Promise<MqttClient>
}

export class BaseMQTTClient implements IBaseMQTTClient {
    protected config: IClientConfig;

    constructor(config: IClientConfig) {
        this.config = {
            username: config.username ?? DEFAULT_OPTION.USERNAME,
            password: config.password ?? DEFAULT_OPTION.PASSWORD,
            url: config.url ?? DEFAULT_OPTION.BROKER_URL,
            clean: config.clean ?? true,
            connectTimeout: config.connectTimeout ?? DEFAULT_OPTION.CONNECTION_TIMEOUT,
            reconnectPeriod: config.reconnectPeriod ?? DEFAULT_OPTION.RECONNECT_PERIOD,
            clientId: config.clientId ?? DEFAULT_OPTION.DEVICE_ID,
            publishedTopics: config.publishedTopics,
            subscribedTopics: config.subscribedTopics,
            handler: config.handler,
            messageHandler: config.messageHandler
        };
    }

    public getConfig(): IClientConfig {
        return this.config;
    }


    private async _init(): Promise<MqttClient> {
        const { url, clientId, clean, connectTimeout, username, password, reconnectPeriod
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
            console.log(`Unable to create connection ${url}`, error);
            throw error;
        }
    }

    public async createMqttClient(): Promise<MqttClient> {
        console.log('creating client');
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
                    console.log(`Received Message for ${clientId}:`, topic, payload.toString());
                }
            });
        } catch (error) {
            console.error(`Error during MQTT operation for ${clientId}:`, error);
        }

        return client;
    }

    public async subscribeTopic(client: MqttClient) {
        const { clientId, subscribedTopics } = this.config;

        try {
            await client.subscribeAsync(subscribedTopics, { qos: 2 });
            console.log(`Subscribed to topic '${subscribedTopics}' for client ${clientId}`);
        } catch (error) {
            console.log(`Unable to subscribe to : ${subscribedTopics}`);
            throw error;
        }
    }

    public async pubishMessage(client: MqttClient, publishMessage: IPublishedMessage) {
        const { clientId, publishedTopics } = this.config;

        try {
            if (publishMessage) {
                for (const publishedTopic of publishedTopics) {
                    await client.publishAsync(
                        publishedTopic,
                        JSON.stringify(publishMessage.payload),
                        { qos: 0, retain: false }
                    );
                    console.log(`${clientId} - Topic is published`);
                }
            }
        } catch (error) {
            console.log(`Unable to publish : ${publishMessage}`);
            throw error;
        }

    }

    public async messageHandler(topic: string, payload: JSON): Promise<void> {
        return await this.config.messageHandler(topic, payload);
    }

    public async handlerFunc(): Promise<void> {
        return await this.config.handler();
    }

    public async delay(milisecond: number): Promise<void> {
        return new Promise(resolve => {
            setTimeout(resolve, milisecond)
        });
    }
}