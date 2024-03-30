import { devices } from './devices/config';

(async () => {
	try {
		const clients: Promise<void> | any[] = [];
		for (const device of devices) {
			clients.push(device.handler());
		}

		// run all client
		await Promise.all(clients);

		console.log('All clients created and connected');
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
