const mqtt = require('mqtt');
const { DEV_2_PASSWORD } = require('../config/environment');

const protocol = 'mqtt';
const host = 'localhost';
const port = '1883';
const clientId = `simulated-pub-soc-2`;
const connectUrl = `${protocol}://${host}:${port}`;

const NAME = 'DEVICE_2';
const subscribedTopic = '/devices/soc2';
const publishedTopic = '/devices/soc1';

const client = mqtt.connect(connectUrl, {
    clientId,
    clean: true,
    connectTimeout: 4000,
    username: NAME,
    password: DEV_2_PASSWORD,
    reconnectPeriod: 1000,
});
  
client.on('connect', () => {
    console.log('Connected ' + NAME);
    
    client.subscribe([subscribedTopic], {
        qos: 0
    }, () => {
        console.log(`Subscribe to topic '${subscribedTopic}'`)
    });

    client.publish(publishedTopic, JSON.stringify({
        temp: 31,
        device_id: NAME
    }), { qos: 2, retain: false }, (error) => {
        console.log('Topic is published');
        if (error) {
            console.error(error);
        }
    });
});

client.on('message', (topic, payload) => {
    console.log('Received Message:', topic, payload.toString());
});

