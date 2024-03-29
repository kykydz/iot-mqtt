const mqtt = require('mqtt');
const { DEV_1_PASSWORD } = require('../../config/environment');

const protocol = 'mqtt';
const host = 'localhost';
const port = '1883';
const clientId = `simulated-sub-soc-1`;
const connectUrl = `${protocol}://${host}:${port}`;

const NAME = 'DEVICE_1';
const subscribedTopic = '/devices/soc1';
const publishedTopic = '/devices/soc2';

const client = mqtt.connect(connectUrl, {
    clientId,
    clean: true,
    connectTimeout: 4000,
    username: NAME,
    password: DEV_1_PASSWORD,
    reconnectPeriod: 1000,
});
  
client.on('connect', () => {
    console.log('Connected ' + NAME);
    
    client.subscribe([subscribedTopic], {
        qos: 2
    }, () => {
        console.log(`Subscribe to topic '${subscribedTopic}'`);
    });

    client.publish(publishedTopic, JSON.stringify({
        temp: 31,
        device_id: NAME
    }), { qos: 0, retain: false }, (error) => {
        console.log('Topic is published');
        console.log();
        if (error) {
            console.error(error);
        }
    });
});

client.on('error', (error) => {
    console.error('MQTT Error:', error);
});

client.on('message', (topic, payload) => {
    console.log('Received Message:', topic, payload.toString())
});

