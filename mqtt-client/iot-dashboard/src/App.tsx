import { mqttConnect } from "./mqtt";
import "bootstrap/dist/css/bootstrap.min.css";

import { Container, Row, Col } from "react-bootstrap";
import Dashboard from "./mqtt/dashboard";

const mqttClient = mqttConnect();

function App() {
	return (
		<div className="App">
			<Container className="container-fluid">
				<Row>
					<Col>
						<h1 className="web-title">IoT Dashboard</h1>
						<br />
					</Col>
				</Row>
				<Dashboard mqttClient={mqttClient} />
			</Container>
		</div>
	);
}

export default App;
