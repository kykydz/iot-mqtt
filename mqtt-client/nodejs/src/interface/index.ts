export interface IPublishedMessage {
	payload: Record<string, any>;
	topic: string;
	deviceId: string;
	qosOpt?: Record<string, any>;
}

export interface IDevice {
	run(): Promise<void>;
}
