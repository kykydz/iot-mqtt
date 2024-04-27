import mqtt from 'mqtt/*';
import React, { useEffect, useState } from 'react';
import { onMqttConnectedHandler } from './index';
import LightSensor from '../components/sensors/light';
import { Col, Row } from 'react-bootstrap';
import { IPayload } from './default.interface';
import { CLIENT_DEFINITION } from './config';

interface IClientProps {
	mqttClient: mqtt.MqttClient;
}

const { CONTROLLER, SENSOR } = CLIENT_DEFINITION;

const MessageRouting: React.FC<IClientProps> = ({ mqttClient }) => {
	const [lightSensorData, setLightSensorData] = useState<
		Record<string, any> | undefined
	>(undefined);

	const messageHandlerFunc = (topic: string, payload: IPayload) => {
		console.log('receive message: ', payload.toString());

		// Filter by topic, then filter by payload.type
		switch (topic) {
			case CONTROLLER.OUTGOING_MSG_TOPICS.SENSOR:
				if (payload.type === SENSOR.LIGHT.CONTENT_TYPE) {
					setLightSensorData({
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
		<Row>
			<Col md="6">
				<LightSensor {...lightSensorData} />
			</Col>

			{/* Put another sensor here */}
			<Col md="6">
				<LightSensor {...lightSensorData} />
			</Col>
		</Row>
	);
};

export default MessageRouting;
