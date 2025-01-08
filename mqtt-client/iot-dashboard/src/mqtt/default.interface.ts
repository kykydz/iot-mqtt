interface IDeviceMetadata {
	MODEL: string;
	REFERENCES: string[];
	SIMULATED_RANGE_OUTPUT: {
		[key: string]: [number, number];
	};
}

interface IDevice {
	[key: string]: {
		METADATA?: IDeviceMetadata;
		PUBLISHES: string[];
		SUBSCRIBES: string[];
		CONTENT_TYPE: string;
	};
}

interface Controller {
	ID: string;
	INCOMING_MSG_TOPICS: string[];
	OUTGOING_MSG_TOPICS: {
		SENSOR: string;
		ACTUATOR: Record<string, string>;
	};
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
	SENSOR: IDevice;
	ACTUATOR: IDevice;
	DASHBOARD: Dashboard;
	MESSAGE_PAYLOAD_CONVENTION: IMessage;
}

export interface IPayload {
	client_id: string;
	type: string;
	value: number;
	timestamp: string;
}

export interface IPublishedMessage {
	payload: IPayload;
	topic: string[];
	qosOpt?: Record<string, any>;
}
export interface ISensorData {
	type?: string;
	data?: string;
	timeStamp?: string;
}

export interface IMessageData {
	lightSensorData: ISensorData | undefined;
	temperatureSensorData: ISensorData | undefined;
}
