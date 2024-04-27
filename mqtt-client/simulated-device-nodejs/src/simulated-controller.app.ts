import { controllers } from './controller/config';

(async () => {
	try {
		const clients: Promise<void> | any[] = [];
		for (const controller of controllers) {
			clients.push(controller.handler());
		}

		// run controller client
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
