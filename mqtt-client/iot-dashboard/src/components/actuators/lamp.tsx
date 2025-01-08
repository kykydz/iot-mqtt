import React from "react";
import { IPayload } from "../../mqtt/default.interface";
import { formatISODate } from "../../utils/date-formatter";
import { CLIENT_DEFINITION } from "../../mqtt/config";

const Lamp: React.FC<any> = (sensorData: IPayload) => {
	// Received input from message
	/**
	 * "SIMULATED_RANGE_OUTPUT": {
					"NIGHT": [0, 149],
					"SUNSET_SUNRISE": [150, 400],
					"DAYLIGHT": [10000, 25000]
				}
	 */
	const rangeLux =
		CLIENT_DEFINITION.SENSOR.LIGHT.METADATA.SIMULATED_RANGE_OUTPUT;
	const maxLux = Math.max(...Object.values(rangeLux).map((v) => v[1]));
	const minLux = Math.min(...Object.values(rangeLux).map((v) => v[0]));
	const brightness =
		sensorData.value >= rangeLux.DAYLIGHT[0] &&
		sensorData.value <= rangeLux.DAYLIGHT[1]
			? 1
			: sensorData.value >= rangeLux.NIGHT[0] &&
			  sensorData.value <= rangeLux.NIGHT[1]
			? minLux
			: (sensorData.value - minLux) / (maxLux - minLux);

	// logic do someting with data
	let luxData = "Waiting for sensor data...";
	let timestamp = "Waiting for sensor data...";
	if (sensorData && typeof sensorData.timestamp === "string") {
		luxData = sensorData.value.toString();
		timestamp = formatISODate(sensorData.timestamp);
	}

	return (
		<div className="card mb-3">
			<div className="card-header text-white light-sensor-header-card">
				Lamp Status
			</div>
			<div className="card-body" style={{ backgroundColor: "#333" }}>
				<div className="row">
					<div className="col d-flex justify-content-center">
						<img
							src="./bulb-line.webp"
							alt="lightbulb"
							style={{
								filter: `brightness(${sensorData.value ? 1 - brightness : 1})`,
								maxWidth: "70%",
								height: "auto",
							}}
						/>
					</div>
				</div>
				<div className="row">
					<div className="col d-flex justify-content-center">
						<p className="card-text text-white"> ON </p>
						<input
							type="range"
							min={minLux}
							max={maxLux}
							value={sensorData.value || 0}
							onChange={(e) =>
								sensorData.value !== undefined &&
								sensorData.value !== null &&
								(e.target as HTMLInputElement).dispatchEvent(
									new CustomEvent("input", {
										detail: {
											value: Number((e.target as HTMLInputElement).value),
										},
									})
								)
							}
							className="w-100"
							style={{
								transition: "transform 0.3s ease-in-out",
							}}
						/>
						<p className="card-text text-white"> OFF </p>
					</div>
				</div>
				<br />
				<div className="col d-flex justify-content-center">
					<span className="card-date">{timestamp}</span>
				</div>
			</div>
		</div>
	);
};

export default Lamp;
