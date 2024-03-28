# Define the base image
FROM eclipse-mosquitto:latest

# Expose the default port (1883)
EXPOSE 1883

# Copy the Mosquitto configuration file (modified)
COPY config/mosquitto.conf /etc/mosquitto/mosquitto.conf

# Copy password
COPY config/password_file /etc/mosquitto/password_file

# Add user
# CMD mosquitto_passwd -c /etc/mosquitto/password_file DEVICE_1

# Run Mosquitto in the foreground
CMD ["mosquitto", "-v"]