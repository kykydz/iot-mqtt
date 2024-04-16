// temperature.ts

import { MqttClient } from 'mqtt';
import { IDeviceHandler } from '../../interface';
import { BaseMQTTClient, IClientConfig } from '../base';
import { CLIENT_DEFINITION } from '../../../config/clients';

const { SENSOR } = CLIENT_DEFINITION;

export class TemperatureSensor implements IDeviceHandler {
    private config: IClientConfig;
    private baseClient: BaseMQTTClient;

    constructor(config: IClientConfig) {
        this.baseClient = new BaseMQTTClient({
            ...config,
            handler: this.handler.bind(this), // Bind the handler method
            messageHandler: this.messageHandler.bind(this), // Bind the messageHandler method
        });
        this.config = this.baseClient.getConfig();
    }

    public async handler(): Promise<void> {
        console.log('Starting Temperature Sensor Device');
        // connect to config
        const client = await this.baseClient.createMqttClient();

        // subscribe to topic
        await this.baseClient.subscribeTopic(client);

        // do something for sensor infinite
        await this.gatherSensorData(client);
    }

    public async messageHandler(topic: string, payload: JSON): Promise<void> {
        console.log(`Temperature Sensor - Received message on ${topic}: ${payload}`);
    }

    private async gatherSensorData(client: MqttClient): Promise<never> {
        const { clientId, publishedTopics } = this.config;

        // publish data every second
        while (true) {
            const temperature = this.readTemperature(); // Read temperature from sensor

            await this.baseClient.pubishMessage(client, {
                payload: {
                    clientId,
                    type: SENSOR.TEMPERATURE.CONTENT_TYPE,
                    timestamp: new Date().toISOString(),
                    value: temperature,
                },
                topic: publishedTopics,
            });
            await this.baseClient.delay(3000);
        }
    }

    private readTemperature(): number {
        // Simulate reading temperature from sensor
        return Math.floor(Math.random() * (40 - 10) + 10); // Random temperature between 10 to 40
    }
}
