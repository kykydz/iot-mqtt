const fs = require('fs');

async function delay(ms) {
	return new Promise((resolve) => {
		setTimeout(() => resolve(), ms);
	});
}

fs.readFile(
	'organizations-10000.csv',
	{ encoding: 'utf-8' },
	async (err, data) => {
		console.log(data);
		const parseData = data.split('\n');
		for (let i = 0; i < parseData.length; i++) {
			console.log({
				data: parseData[i].split(','),
				buffer: Buffer.from(parseData[i].split(',')),
			});
			await delay(2000);
		}
	}
);

// const result = fs.readFileSync('organizations-10000.csv');
