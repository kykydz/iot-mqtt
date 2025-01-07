import { MqttClient } from "mqtt/*";
import { IHandler, IMessage, IPayload } from "../../interface";
import { BaseMQTTClient, IClientConfig } from "../base";
import { CLIENT_DEFINITION } from "../../config/clients";

const { SENSOR } = CLIENT_DEFINITION;

export class LightSensor implements IHandler {
	private config: IClientConfig;
	private baseClient: BaseMQTTClient;

	constructor(config: IClientConfig) {
		this.baseClient = new BaseMQTTClient({
			...config,
			handler: this.handler,
			messageHandler: this.messageHandler,
		});
		this.config = this.baseClient.getConfig();
	}

	public async handler(): Promise<void> {
		console.log("Starting Light Sensor Device");
		// connect to config
		const client = await this.baseClient.createMqttClient();

		// subscribe to topic
		await this.baseClient.subscribeTopic(client);

		// do something for sensor infinite
		await this.gatherSensorData(client);
	}

	public async messageHandler(topic: string, payload: IPayload): Promise<void> {
		console.log(
			`Client 1 - Received message on ${topic}: ${JSON.stringify(payload)}`
		);
	}

	private async gatherSensorData(client: MqttClient): Promise<never> {
		const { clientId, publishedTopics } = this.config;

		// publish data every second
		while (true) {
			const lux = this.generateSimulatedSensorValue();

			await this.baseClient.pubishMessage(
				{
					payload: {
						clientId,
						type: SENSOR.LIGHT.CONTENT_TYPE,
						timestamp: new Date().toISOString(),
						value: lux,
					},
					topic: publishedTopics,
				},
				client
			);
			await this.baseClient.delay(3000);
		}
	}

	private generateSimulatedSensorValue(): number {
		// this just random number simulate lux based from mqtt-client/client-definition.json
		// in SIMULATED_RANGE_OUTPUT_LUX

		// this function do:
		// 1. random pick NIGHT, SUNSET_SUNRISE, or DAYLIGHT
		// 2. random number from the defined range

		// reference: https://www.biomaker.org/block-catalogue/2021/12/17/lux-light-sensor-bh1750
		const DEFINED_SIMULATED_OUTPUT =
			SENSOR.LIGHT.METADATA.SIMULATED_RANGE_OUTPUT;
		const keys = Object.keys(DEFINED_SIMULATED_OUTPUT);

		// Randomly select a key
		const selectedKey = keys[Math.floor(Math.random() * keys.length)];

		// Get the range associated with the selected key
		const selectedRange = DEFINED_SIMULATED_OUTPUT[selectedKey];

		// Generate a random number within the selected range
		const randomValue =
			Math.random() * (selectedRange[1] - selectedRange[0]) + selectedRange[0];

		return Math.floor(randomValue);
	}
}
