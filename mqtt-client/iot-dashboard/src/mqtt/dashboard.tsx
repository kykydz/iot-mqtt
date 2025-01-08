import mqtt, { MqttClient } from "mqtt";
import React, { useEffect, useState } from "react";
import { onMqttConnectedHandler } from "./index";
import LightSensor from "../components/sensors/light";
import TemperatureSensor from "../components/sensors/temperature";
import { Col, Row } from "react-bootstrap";
import { IPayload } from "./default.interface";
import { CLIENT_DEFINITION } from "./config";
import DashboardLayout from "../components/dashboard-layout";

interface IClientProps {
	mqttClient: MqttClient;
}

const { CONTROLLER, SENSOR, DASHBOARD } = CLIENT_DEFINITION;

const Dashboard: React.FC<IClientProps> = ({ mqttClient }) => {
	const [lightSensorData, setLightSensorData] = useState<IPayload | undefined>(
		undefined
	);
	const [temperatureSensorData, setTemperatureSensorData] = useState<
		IPayload | undefined
	>(undefined);

	const messageHandlerFunc = (topic: string, payload: IPayload) => {
		console.log("receive message: ", payload);

		// Filter by topic, then filter by payload.type
		switch (topic) {
			case CONTROLLER.OUTGOING_MSG_TOPICS.SENSOR:
				if (payload.type === SENSOR.LIGHT.CONTENT_TYPE) {
					setLightSensorData({
						...payload,
					});
				} else if (payload.type === SENSOR.TEMPERATURE.CONTENT_TYPE) {
					setTemperatureSensorData({
						...payload,
					});
				}
				break;
			// expect to not handle for demo
			case CONTROLLER.OUTGOING_MSG_TOPICS.ACTUATOR.AC:
			case CONTROLLER.OUTGOING_MSG_TOPICS.ACTUATOR.LAMP:
			default:
				break;
		}
	};

	useEffect(() => {
		onMqttConnectedHandler(mqttClient, messageHandlerFunc);
	}, []);

	return (
		<DashboardLayout
			lightSensorData={lightSensorData}
			temperatureSensorData={temperatureSensorData}
		/>
	);
};

export default Dashboard;
