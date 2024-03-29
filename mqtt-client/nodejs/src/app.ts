import mqtt from 'mqtt/*';
import { devices } from './devices/config';

(async () => {
    const clients: Promise<void>[] = [];
    for (const device of devices) {
        clients.push(device.handlerFunc());
    }

    await Promise.all(clients);
    console.log('All clients created and connected');
})