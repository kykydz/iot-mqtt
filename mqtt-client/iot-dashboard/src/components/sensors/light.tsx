import React from "react";
import "../../style/custom.css";
import { formatISODate } from "../../utils/date-formatter";
import { IPayload } from "../../mqtt/default.interface";
import { CLIENT_DEFINITION } from "../../mqtt/config";

const LightSensor: React.FC<any> = (sensorData: IPayload) => {
	// logic do someting with data
	let luxData = "Waiting for sensor data...";
	let timestamp = "Waiting for sensor data...";
	let lightStatus = "Waiting for sensor data...";
	if (sensorData && typeof sensorData.timestamp === "string") {
		luxData = sensorData.value.toString(); // only dummy calculation
		timestamp = formatISODate(sensorData.timestamp);
	}

	// Received input from message
	const lux = Number(luxData);
	const LUX_RANGE =
		CLIENT_DEFINITION.SENSOR.LIGHT.METADATA.SIMULATED_RANGE_OUTPUT;
	if (lux >= LUX_RANGE.DAYLIGHT[0] && lux <= LUX_RANGE.DAYLIGHT[1]) {
		// DAYLIGHT
		lightStatus = "It's daylight! Look like its sunny day!";
	} else if (
		lux >= LUX_RANGE.SUNSET_SUNRISE[0] &&
		lux <= LUX_RANGE.SUNSET_SUNRISE[1]
	) {
		// SUNSET_SUNRISE
		lightStatus = "It's Sunset or Sunrise time! The vibe is nice to go outside";
	} else if (lux >= LUX_RANGE.NIGHT[0] && lux <= LUX_RANGE.NIGHT[1]) {
		// NIGHT
		lightStatus = "It's night! Look like its dark outside.";
	}

	return (
		<div className="card mb-3">
			<div className="card-header text-white light-sensor-header-card">
				Light Sensor
			</div>
			<div className="card-body">
				<p className="card-text">Current light intensity:</p>
				<h5 className="card-title">{luxData} Lux</h5>
				<p className="card-text">{lightStatus}</p>
				<p style={{ color: "grey" }}>
					Min Lux: {LUX_RANGE.NIGHT[0]} | Max Lux: {LUX_RANGE.DAYLIGHT[1]}
				</p>
				<span className="card-date">{timestamp}</span>
			</div>
		</div>
	);
};

export default LightSensor;
