// Define connection options interface
export interface IBaseMqttClientOptions {
	PROTOCOL: string;
	HOST: string;
	PORT: number;
	BROKER_URL: string;
}

export interface IPublishedMessage {
	temp: number;
	device_id: string;
}
