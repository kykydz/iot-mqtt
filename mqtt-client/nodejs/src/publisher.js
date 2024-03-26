const mqtt = require('mqtt');

const protocol = 'mqtt';
const host = 'localhost';
const port = '1883';
const clientId = `simulated-pub-soc-1`;

const connectUrl = `${protocol}://${host}:${port}`;

const client = mqtt.connect(connectUrl, {
    clientId,
    clean: true,
    connectTimeout: 4000,
    username: 'emqx',
    password: 'public',
    reconnectPeriod: 1000,
});

const NAME = 'DEVICE_1';
const subscribedTopic = '/devices/soc1';
const publishedTopic = '/devices/soc2';
  
client.on('connect', () => {
    console.log('Connected ' + NAME);
    
    client.subscribe([subscribedTopic], () => {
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

