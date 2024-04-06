# Use an official Python runtime version 3.12-slim as the base image
FROM python:3.12-slim

# Set the working directory in the container to /app
WORKDIR /app

# Copy the Python file (client.py) into the container at /app
COPY client.py /app

# Copy the requirements.txt file into the container at /app
COPY requirement.txt /app

# Install all the required packages listed in requirements.txt
RUN pip install --no-cache-dir -r requirement.txt

# Run client.py when the container is launched
CMD ["python", "client.py"]