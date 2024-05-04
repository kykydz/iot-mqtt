import React from 'react';
import { formatISODate } from '../../utils/date-formatter';
import { IPayload } from '../../mqtt/default.interface';

const TemperatureSensor: React.FC<any> = (temperatureData: IPayload) => {
	let temperature = 'Waiting for sensor data...';
	let timestamp = 'Waiting for sensor data...';
	console.log('inside component sensor temperature');

	if (temperatureData && temperatureData.value) {
		console.log('inside if', temperatureData);
		temperature = temperatureData.value.toString();
		timestamp = temperatureData.timestamp
			? formatISODate(temperatureData.timestamp)
			: 'Timestamp not available';
	}

	return (
		<div className="card mb-3">
			<div className="card-header text-white temperature-sensor-header-card">
				Temperature Sensor
			</div>
			<div className="card-body">
				<h5 className="card-title">{temperature}</h5>
				<p className="card-text">Current temperature reading.</p>
				<span className="card-date">{timestamp}</span>
			</div>
		</div>
	);
};

export default TemperatureSensor;
