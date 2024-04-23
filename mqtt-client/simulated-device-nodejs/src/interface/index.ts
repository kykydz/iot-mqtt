interface SensorMetadata {
	MODEL: string;
	REFERENCES: string[];
	SIMULATED_RANGE_OUTPUT_LUX: {
		[key: string]: [number, number];
	};
}

interface Sensor {
	[key: string]: {
		METADATA?: SensorMetadata;
		PUBLISHES: string[];
		SUBSCRIBES: string[];
		CONTENT_TYPE: string;
	};
}

interface Actuator {
	[key: string]: {
		SUBSCRIBES: string[];
	};
}

interface Controller {
	ID: string;
	INCOMING_MSG_TOPICS: string[];
	OUTGOING_MSG_TOPICS: string[];
}

interface Dashboard {
	ID: string;
	PUBLISHES: string[];
	SUBSCRIBES: {
		SENSOR: string;
		ACTUATOR: {
			LAMP: string;
			AC: string;
		};
	};
}

export interface IMessage {
	CLIENT_ID: string;
	TYPE: string;
	VALUE: string;
	TIMESTAMP: string;
}

export interface IClientDefinition {
	CONTROLLER: Controller;
	SENSOR: Sensor;
	ACTUATOR: Actuator;
	DASHBOARD: Dashboard;
	MESSAGE_PAYLOAD_CONVENTION: IMessage;
}

export interface IPayload {
	clientId: string;
	type: string;
	value: number;
	timestamp: string;
}

export interface IPublishedMessage {
	payload: IPayload;
	topic: string[];
	qosOpt?: Record<string, any>;
}

export interface IDeviceHandler {
	handler(): Promise<void>;
	messageHandler(topic: string, payload: IPayload): Promise<void>;
}
