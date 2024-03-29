import { devices, SENSOR } from './devices/config';
import { LightSensor } from './devices/sensor/light';

(async () => {
    try {
        // const clients: Promise<void>[] = [];
        // for (const device of devices) {
        //     clients.push(device.handlerFunc());
        // }

        // await Promise.all(clients);
        await new LightSensor({
            clientId: SENSOR.LIGHT.ID,
            subscribedTopic: SENSOR.LIGHT.TOPIC_SUBSCRIPTIONS
        }).main();
        console.log('All clients created and connected');
    } catch (error) {
        console.log(error);
    }

});

process.on('uncaughtException', (err) => {
    console.log(err);
});
process.on('unhandledRejection', (err) => {
    console.log(err);
});