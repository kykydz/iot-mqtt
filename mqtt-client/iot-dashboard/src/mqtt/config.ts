/**
 * @description
 * THIS ONLY COPY PASTE FROM mqtt-client/client-definition.json
 * MAKE SURE BOTH ARE IDENTIC
 */
export const CLIENT_DEFINITION = {
	CONTROLLER: {
		ID: "CONTROLLER-SVC",
		INCOMING_MSG_TOPICS: ["/device/sensor/data"],
		OUTGOING_MSG_TOPICS: {
			SENSOR: "/dashboard/simulated/sensor/data",
			ACTUATOR: {
				LAMP: "/dashboard/simulated/actuator/lamp",
				AC: "/dashboard/simulated/actuator/ac",
			},
		},
	},
	SENSOR: {
		LIGHT: {
			METADATA: {
				MODEL: "BH1750",
				REFERENCES: [
					"https://www.mouser.de/datasheet/2/348/Rohm_11162017_ROHMS34826-1-1279292.pdf",
					"https://github.com/claws/BH1750",
					"https://www.biomaker.org/block-catalogue/2021/12/17/lux-light-sensor-bh1750",
				],
				SIMULATED_RANGE_OUTPUT: {
					NIGHT: [0, 149],
					SUNSET_SUNRISE: [150, 400],
					DAYLIGHT: [10000, 25000],
				},
			},
			CONTENT_TYPE: "LIGHT",
			PUBLISHES: ["/device/sensor/data"],
			SUBSCRIBES: [],
		},
		TEMPERATURE: {
			METADATA: {
				MODEL: "LM35",
				REFERENCES: [],
				SIMULATED_RANGE_OUTPUT_CELCIUS: {
					COLD: [0, 15],
					NORMAL: [16, 30],
					HOT: [31, 50],
				},
			},
			CONTENT_TYPE: "TEMPERATURE",
			PUBLISHES: ["/device/sensor/data"],
			SUBSCRIBES: [],
		},
	},
	ACTUATOR: {
		SIMULATED_LAMP: {
			METADATA: {
				MODEL: "LED",
				REFERENCES: [],
				SIMULATED_RANGE_OUTPUT: {
					DIM_RAW_VALUE: [0, 255],
				},
			},
			CONTENT_TYPE: "LAMP",
			SUBSCRIBES: ["/dashboard/simulated/actuator/lamp"],
		},
	},
	DASHBOARD: {
		ID: "DASHBOARD-VIEW-CONTROL",
		PUBLISHES: [],
		SUBSCRIBES: {
			SENSOR: "/dashboard/simulated/sensor/data",
			ACTUATOR: {
				LAMP: "/dashboard/simulated/actuator/lamp",
				AC: "/dashboard/simulated/actuator/ac",
			},
		},
	},
	MESSAGE_PAYLOAD_CONVENTION: {
		TYPE: "type",
		VALUE: "value",
		TIMESTAMP: "timestamp",
		CLIENT_ID: "client_id",
	},
};

// IMPORTANT please only copy paste from "mqtt-client/mqtt-topic-route.json"
const BROKER_HOST = process.env.BROKER_HOST || "localhost";
export const MQTT_ROUTE_CONFIG = {
	URL: `ws://${BROKER_HOST}:9001`,
};
