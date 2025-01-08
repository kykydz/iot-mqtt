import { MqttClient } from "mqtt/*";
import { IHandler, IMessage, IPayload } from "../interface";
import { BaseMQTTClient, IClientConfig } from "../devices/base";
import { CLIENT_DEFINITION } from "../config/clients";

const { DASHBOARD, CONTROLLER } = CLIENT_DEFINITION;

export class Service implements IHandler {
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
		console.log("Starting Controller");
		// connect to config and create client
		const createdClient = await this.baseClient.createMqttClient();

		// set configuration
		this.baseClient.setClient(createdClient);
		this.baseClient.setBaseClient(this.baseClient);
		// this.config = this.baseClient.getConfig();

		// subscribe to topic
		await this.baseClient.subscribeTopic(createdClient);
	}

	public async messageHandler(topic: string, payload: IPayload): Promise<void> {
		console.log(`Received message on ${topic}: ${JSON.stringify(payload)}`);

		// const currentConfig = this.baseClient.getConfig();
		let record: IPayload;
		let topicToPublish: string[] = [];

		switch (topic) {
			// handle data received in this topic route as sensor data
			case CONTROLLER.INCOMING_MSG_TOPICS.SENSOR:
				record = payload;
				topicToPublish.push(
					CLIENT_DEFINITION.CONTROLLER.OUTGOING_MSG_TOPICS.SENSOR
				);
				break;
			// handle data received in this topic route as ACTION
			// forward for actuator behaviour
			case DASHBOARD.SUBSCRIBES.ACTUATOR.LAMP:
				record = payload;
				topicToPublish.push(
					CLIENT_DEFINITION.CONTROLLER.OUTGOING_MSG_TOPICS.ACTUATOR.AC
				);
			case DASHBOARD.SUBSCRIBES.ACTUATOR.AC:
				record = payload;
				topicToPublish.push(
					CLIENT_DEFINITION.CONTROLLER.OUTGOING_MSG_TOPICS.ACTUATOR.AC
				);
				break;
			default:
				break;
		}

		await this.baseClient.pubishMessage({
			payload,
			topic: topicToPublish,
		});
	}
}
