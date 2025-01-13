import React from "react";
import { formatISODate } from "../../utils/date-formatter";
import { IPayload } from "../../mqtt/default.interface";
import { CLIENT_DEFINITION } from "../../mqtt/config";

const TemperatureSensor: React.FC<any> = (temperatureData: IPayload) => {
	let temperature = "Waiting for sensor data...";
	let timestamp = "Waiting for sensor data...";
	let temperatureStatus = "Waiting for sensor data...";
	let temperatureValue;
	const TEMPERATURE_RANGE =
		CLIENT_DEFINITION.SENSOR.TEMPERATURE.METADATA
			.SIMULATED_RANGE_OUTPUT_CELCIUS;

	if (temperatureData && temperatureData.value) {
		temperature = temperatureData.value.toString();
		timestamp = temperatureData.timestamp
			? formatISODate(temperatureData.timestamp)
			: "Timestamp not available";

		temperatureValue = Number(temperature);
		if (
			temperatureValue >= TEMPERATURE_RANGE.COLD[0] &&
			temperatureValue <= TEMPERATURE_RANGE.COLD[1]
		) {
			// COLD
			temperatureStatus = "It's cold! The temperature is quite low.";
		} else if (
			temperatureValue >= TEMPERATURE_RANGE.NORMAL[0] &&
			temperatureValue <= TEMPERATURE_RANGE.NORMAL[1]
		) {
			// NORMAL
			temperatureStatus = "The temperature is normal.";
		} else {
			// HOT
			temperatureStatus = "It's hot! The temperature is quite high.";
		}
	}

	return (
		<div className="card mb-3">
			<div className="card-header text-white temperature-sensor-header-card">
				Temperature Sensor
			</div>
			<div className="card-body">
				<p className="card-text">Current temperature:</p>
				<h5 className="card-title">{temperature} °C</h5>
				<p className="card-text">{temperatureStatus}</p>
				<p style={{ color: "grey" }}>
					Min Temp: {TEMPERATURE_RANGE.COLD[0]} °C | Max Temp:{" "}
					{TEMPERATURE_RANGE.HOT[1]} °C
				</p>
				<span className="card-date">{timestamp}</span>
			</div>
		</div>
	);
};

export default TemperatureSensor;
