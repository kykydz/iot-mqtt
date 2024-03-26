# Define the base image
FROM eclipse-mosquitto:latest

# Expose the default port (1883)
EXPOSE 1883

# Copy the Mosquitto configuration file (modified)
COPY mosquitto.conf /etc/mosquitto/mosquitto.conf

# Run Mosquitto in the foreground
CMD ["mosquitto", "-v"]