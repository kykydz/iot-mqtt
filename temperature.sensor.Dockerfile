# Use a lightweight Node.js base image
FROM python:3.12-slim AS builder

# Set working directory
WORKDIR /app

# Copy files to volume
COPY mqtt-client/client-definition.json ./mqtt-client/client-definition.json
COPY mqtt-client/simulated-device-python/requirements.txt ./mqtt-client/simulated-device-python/requirements.txt
COPY mqtt-client/simulated-device-python/src ./mqtt-client/simulated-device-python/

# Install dependencies (in /clients)
WORKDIR /app/mqtt-client/simulated-device-python

RUN pip install --no-cache-dir -r requirements.txt