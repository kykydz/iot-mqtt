# Use Python slim image
FROM python:3.12-slim

# Set working directory
WORKDIR /app

# Copy requirements and install dependencies
COPY simulated-device-python/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code and shared config
COPY simulated-device-python/src ./src
COPY client-definition.json ../client-definition.json

# Run the sensor application
CMD ["python3", "src/simulated-sensor.app.py"]
