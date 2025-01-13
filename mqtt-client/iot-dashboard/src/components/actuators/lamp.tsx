import React from "react";
import { IPayload } from "../../mqtt/default.interface";
import { formatISODate } from "../../utils/date-formatter";
import { CLIENT_DEFINITION } from "../../mqtt/config";

const Lamp: React.FC<any> = (sensorData: IPayload) => {
	// Received input from message
	const rangeLux =
		CLIENT_DEFINITION.SENSOR.LIGHT.METADATA.SIMULATED_RANGE_OUTPUT;
	const maxLux = Math.max(...Object.values(rangeLux).map((v) => v[1]));
	const minLux = Math.min(...Object.values(rangeLux).map((v) => v[0]));
	const brightness = (maxLux - sensorData.value) / (maxLux - minLux);

	// logic do someting with data
	let timestamp = "Waiting for sensor data...";
	if (sensorData && typeof sensorData.timestamp === "string") {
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
								filter: `brightness(${brightness})`,
								maxWidth: "50%",
								height: "auto",
							}}
						/>
					</div>
				</div>
				<div className="row">
					<div className="col d-flex justify-content-center">
						<p className="card-text text-white"> OFF </p>
						<input
							type="range"
							min={0}
							max={1}
							value={brightness || 0}
							onChange={(e) =>
								brightness !== undefined &&
								brightness !== null &&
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
						<p className="card-text text-white"> ON </p>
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
