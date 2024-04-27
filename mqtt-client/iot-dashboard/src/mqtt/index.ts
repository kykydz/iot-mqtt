import mqtt from 'mqtt';
import { CLIENT_DEFINITION, MQTT_ROUTE_CONFIG } from './config';
import { IPayload } from './default.interface';

const { DASHBOARD } = CLIENT_DEFINITION;

interface IMssgHandlerFunc {
    (topic: string, payload: IPayload): void;
}

export const mqttConnect = (): mqtt.MqttClient => {
    const client = mqtt.connect(MQTT_ROUTE_CONFIG.URL, {
        protocol: 'mqtt',
        clientId: DASHBOARD.ID,
    });

    return client;
};

export const onMqttConnectedHandler = (
    client: mqtt.MqttClient,
    mssgHandlerFunc: IMssgHandlerFunc
) => {
    client.on('connect', () => {
        console.log('Connected to MQTT Broker');
        subscribeToTopic(client, mssgHandlerFunc);
    });

    client.on('error', (err) => {
        console.error('MQTT Error:', err);
    });
};

export const subscribeToTopic = (
    client: mqtt.MqttClient,
    mssgHandlerFunc: IMssgHandlerFunc
) => {
    DASHBOARD.SUBSCRIBES.forEach((topic) => {
        client.subscribe(topic);
        console.log('subscribed to topic ', topic);
    });
    client.on('message', (topic: string, payload: Buffer) => {
        const jsonPayload = JSON.parse(payload.toString());
        mssgHandlerFunc(topic, jsonPayload);
    });
};

export const publishToTopic = (client: mqtt.MqttClient, message: object) => {
    const payload = JSON.stringify(message);
    DASHBOARD.PUBLISHES.forEach((topic) => {
        client.publish(topic, payload);
        console.log('published to topic ', topic);
    });
};
