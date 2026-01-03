import { existsSync } from "fs";

export const DEV_1_PASSWORD = process.env.DEV_1_PASSWORD;
export const DEV_2_PASSWORD = process.env.DEV_2_PASSWORD;
export const CLIENT_DEFINITION_PATH = (() => {
	const tempPath = "client-definition.temp.json";
	const path = "client-definition.json";
	if (!existsSync(path)) {
		return tempPath;
	}
	return path;
})();
