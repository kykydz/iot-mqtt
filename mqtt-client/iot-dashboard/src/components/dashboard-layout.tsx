import { Col } from "react-bootstrap";
import LightSensor from "./sensors/light";
import TemperatureSensor from "./sensors/temperature";
import { IMessageData } from "../mqtt/default.interface";
import Lamp from "./actuators/lamp";
import AirCon from "./actuators/air-con";

const DashboardLayout: React.FC<IMessageData> = ({
	lightSensorData,
	temperatureSensorData,
}) => {
	return (
		<div className="container-fluid">
			<div className="row">
				<Col md="6">
					<LightSensor {...lightSensorData} />
				</Col>
				<Col md="6">
					<Lamp {...lightSensorData} />
				</Col>
			</div>
			<div className="row">
				<Col md="6">
					<TemperatureSensor {...temperatureSensorData} />
				</Col>
				<Col md="6">
					<AirCon {...temperatureSensorData} />
				</Col>
			</div>
		</div>
	);
};

export default DashboardLayout;
