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
    subscribedTopic: string[];
    messageHandler?: (topic: string, payload: JSON) => Promise<void>;
    handler?: () => Promise<void>;
}

interface IBaseMQTTClient {
    createMqttClient(): Promise<MqttClient>
}

export class BaseMQTTClient implements IBaseMQTTClient {
    protected config: IClientConfig;

    constructor(config: IClientConfig) {
        this.config = config;

        this.config.username = this.config.username || DEFAULT_OPTION.USERNAME;
        this.config.password = this.config.password || DEFAULT_OPTION.PASSWORD;

        this.config.url = this.config.url || DEFAULT_OPTION.BROKER_URL;
        this.config.clean = config.clean || true;
        this.config.connectTimeout =
            config.connectTimeout || DEFAULT_OPTION.CONNECTION_TIMEOUT;
        this.config.reconnectPeriod =
            config.reconnectPeriod || DEFAULT_OPTION.RECONNECT_PERIOD;

        this.config.clientId = config.clientId || DEFAULT_OPTION.DEVICE_ID;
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
        const { clientId, subscribedTopic } = this.config;

        await client.subscribeAsync(subscribedTopic, { qos: 2 });
        console.log(`Subscribed to topic '${subscribedTopic}' for client ${clientId}`);
    }

    public async pubishMessage(client: MqttClient, publishMessage: IPublishedMessage) {
        const { clientId } = this.config;

        if (publishMessage) {
            await client.publishAsync(publishMessage.topic, JSON.stringify(publishMessage), { qos: 0, retain: false });
            console.log(`${clientId} - Topic is published`);
        }
    }

    public async messageHandler(topic: string, payload: JSON): Promise<void> {
        return await this.config.messageHandler(topic, payload);
    }

    public async handlerFunc(): Promise<void> {
        return this.config.handler();
    }

    public async delay(milisecond: number): Promise<void> {
        return new Promise(resolve => {
            setTimeout(resolve, milisecond)
        });
    }
}