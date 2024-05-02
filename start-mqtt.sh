# Start MQTT Broker (using docker-compose)
tmux new-session -d -s broker "docker compose -f mqtt-broker/docker-compose.yaml up -d"  

# Start ReactJS frontend
tmux new-session -d -s reactjs "npm --prefix mqtt-client/iot-dashboard run start -d"

# Start NodeJS clients (controller and sensor-light)
# tmux new-session -d -s controller "cd iot-mqtt/mqtt-clients/nodejs && npm run start:controller"
# tmux new-session -d -s sensor-light "cd iot-mqtt/mqtt-clients/nodejs && npm run start:sensor-light"

# Start Python client (temperature sensor)
# tmux new-session -d -s sensor-temp "cd iot-mqtt/mqtt-clients/python && python main.py"

# Attach to all tmux sessions (optional)
tmux attach
