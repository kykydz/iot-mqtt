import React from "react";
import { IPayload } from "../../mqtt/default.interface";
import { formatISODate } from "../../utils/date-formatter";
import { CLIENT_DEFINITION } from "../../mqtt/config";
import "./style-helper.css";
import { useEffect, useState } from "react";

const AirCon: React.FC<any> = (sensorData: IPayload) => {
	const rangeTemp =
		CLIENT_DEFINITION.SENSOR.TEMPERATURE.METADATA
			.SIMULATED_RANGE_OUTPUT_CELCIUS;
	const maxTemp = Math.max(...Object.values(rangeTemp).map((v) => v[1]));
	const minTemp = Math.min(...Object.values(rangeTemp).map((v) => v[0]));
	const [animationSpeed, setAnimationSpeed] = useState(2);

	useEffect(() => {
		const speed = () => {
			return sensorData.value || sensorData.value === 0
				? ((maxTemp - sensorData.value) / (maxTemp - minTemp)) * 2
				: 2;
		};
		setAnimationSpeed(speed());
	}, [sensorData.value]);

	let timestamp = "Waiting for sensor data...";
	if (sensorData && typeof sensorData.timestamp === "string") {
		timestamp = formatISODate(sensorData.timestamp);
	}

	return (
		<div className="card mb-3">
			<div className="card-header text-white light-sensor-header-card">
				Air Conditioner Status
			</div>
			<div className="card-body" style={{ backgroundColor: "#333" }}>
				<div className="row">
					<div className="col d-flex justify-content-center">
						<img
							src="./fan_white.png"
							alt="air-con"
							style={{
								maxWidth: "40%",
								height: "auto",
								filter: `brightness(${
									sensorData.value || sensorData.value === 0
										? 2 - animationSpeed
										: 0.5
								})`,
								animationDuration:
									sensorData.value || sensorData.value === 0
										? `${animationSpeed}s`
										: "0s",
							}}
							className="animated-fan"
						/>
					</div>
				</div>
				<div className="row">
					<div className="col d-flex justify-content-center">
						<p className="card-text text-white"> OFF </p>
						<input
							type="range"
							min={minTemp}
							max={maxTemp}
							value={sensorData.value || 0}
							onChange={(e) =>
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
								outline: "none",
								background: "none",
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

export default AirCon;
