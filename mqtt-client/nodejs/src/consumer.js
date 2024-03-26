const mqtt = require('mqtt');

const protocol = 'mqtt';
const host = 'localhost';
const port = '1883';
const clientId = `simulated-sub-soc-1`;

const connectUrl = `${protocol}://${host}:${port}`;

const client = mqtt.connect(connectUrl, {
    clientId,
    clean: true,
    connectTimeout: 4000,
    username: 'emqx',
    password: 'public',
    reconnectPeriod: 1000,
});

const NAME = 'DEVICE_2';
const subscribedTopic = '/devices/soc2';
const publishedTopic = '/devices/soc1';
  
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

client.on('message', (topic, payload) => {
    console.log('Received Message:', topic, payload.toString())
});

