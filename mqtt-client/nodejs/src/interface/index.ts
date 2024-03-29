export interface IPublishedMessage {
	payload: Record<string, any>;
	topic: string;
	deviceId: string;
	qosOpt?: Record<string, any>;
}