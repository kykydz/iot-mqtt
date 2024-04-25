import mqtt, { MqttClient } from 'mqtt';
import React, { useEffect, useState } from 'react';
import { onMqttConnectedHandler } from './index';
import LightSensor from '../components/sensors/light';
import TemperatureSensor from '../components/sensors/temperature';
import { Col, Row } from 'react-bootstrap';
import { IPayload } from './default.interface';
import { CLIENT_DEFINITION } from './config';

interface IClientProps {
    mqttClient: MqttClient;
}

const { DASHBOARD } = CLIENT_DEFINITION;

const MessageRouting: React.FC<IClientProps> = ({ mqttClient }) => {
    const [lightSensorData, setLightSensorData] = useState<Record<string, any> | undefined>(undefined);
    const [temperatureSensorData, setTemperatureSensorData] = useState<Record<string, any> | undefined>(undefined);

    const messageHandlerFunc = (topic: string, payload: IPayload) => {
        console.log('receive message: ', payload.toString());

        switch (topic) {
            case DASHBOARD.PUBLISHES[0]:
                setLightSensorData({
                    ...payload,
                });
                break;
            case DASHBOARD.PUBLISHES[1]:
                setTemperatureSensorData({
                    temperature: payload.data,
                    ...payload,
                });
                break;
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
            <Col md="6">
                <TemperatureSensor {...temperatureSensorData} />
            </Col>
        </Row>
    );
};

export default MessageRouting;
