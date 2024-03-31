export interface IPublishedMessage {
	payload: Record<string, any>;
	topic: string[];
	deviceId: string;
	qosOpt?: Record<string, any>;
}

export interface IDeviceHandler {
	handler(): Promise<void>;
	messageHandler(topic: string, payload: JSON): Promise<void>;
}