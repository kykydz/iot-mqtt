import React from 'react';
import '../../style/custom.css';
import { formatISODate } from '../../utils/date-formatter';
import { IPayload } from '../../mqtt/default.interface';

const LightSensor: React.FC<any> = (sensorData: IPayload) => {
	// logic do someting with data
	let luxData = 'Waiting for sensor data...';
	let timestamp = 'Waiting for sensor data...';
	if (sensorData && typeof sensorData.timestamp === 'string') {
		luxData = sensorData.value.toString(); // only dummy calculation
		timestamp = formatISODate(sensorData.timestamp);
	}

	return (
		<div className="card mb-3">
			<div className="card-header text-white light-sensor-header-card">
				Light Sensor
			</div>
			<div className="card-body">
				<h5 className="card-title">{luxData}</h5>
				<p className="card-text">Current light intensity.</p>
				<span className="card-date">{timestamp}</span>
			</div>
		</div>
	);
};

export default LightSensor;
