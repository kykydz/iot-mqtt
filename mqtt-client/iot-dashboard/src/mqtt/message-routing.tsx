import mqtt from 'mqtt/*';
import React, { useEffect, useState } from 'react';
import { ISensorData, onMqttConnectedHandler } from './index';
import LightSensor from '../components/sensors/light';
import { Col, Row } from 'react-bootstrap';

interface IClientProps {
	mqttClient: mqtt.MqttClient;
}

const MessageRouting: React.FC<IClientProps> = ({ mqttClient }) => {
	const [lightSensorData, setLightSensorData] = useState<
		Record<string, any> | undefined
	>(undefined);

	const messageHandlerFunc = (topic: string, payload: ISensorData) => {
		console.log('receive message: ', payload.toString());

		switch (payload.type) {
			case 'light':
				setLightSensorData({
					luminousity: payload.data,
					...payload,
				});
				break;
			default:
				setLightSensorData({});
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
