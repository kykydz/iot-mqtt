import { devices } from './devices/config';

(async () => {
	try {
		const clients: Promise<void> | any[] = [];
		for (const device of devices) {
			clients.push(device.handler());
		}

		// run simulated sensor to send data
		await Promise.all(clients);

		console.log('All sensor clients created and connected');
	} catch (error) {
		console.log(error);
	}
})();

process.on('uncaughtException', (err) => {
	console.log(err);
});
process.on('unhandledRejection', (err) => {
	console.log(err);
});
