# **Simulation IoT Home System using MQTT as Communication Protocol**

This project simulates an Internet of Things (IoT) home system using MQTT as the communication protocol. It leverages Docker containers for a lightweight and portable deployment.

This repository contains the source code for some programming language simulation of an IoT home system. The simulation utilizes MQTT for communication between devices, mimicking real-world interactions within a smart home environment. Docker containers are employed to package the application and its dependencies, ensuring a consistent and isolated environment across different systems.

## **System Architecture**

![sys arch](https://github.com/kykydz/iot-mqtt/blob/main/docs/system-architecture.png)

## **Requirements**
To run this project, you will need the following:

1. Node.js and npm (or yarn): These tools are used to manage project dependencies and run the simulation. You can download them from the official Node.js website: https://nodejs.org/en
2. Docker: Docker is required to build and run the containerized application. Download and install Docker based on your operating system from the official website: https://www.docker.com/

> **Author System**
> - NodeJs v18.17.0
> - Typescript v5.3.3
> - NPM v9.6.7

## **Getting Started**
1. Clone repository `git clone https://github.com/kykydz/iot-mqtt`
2. Make sure you already inside the root folder
3. Running Broker:
   1. Go to `mqtt-broker/` folder
   2. Open terminal then run `docker compose -f docker-compose.yaml up` this will automatically run dockerized MQTT broker which run and redirect to your host local port on `1883:1883`
4. NodeJs Simulated Client:
   1. Go to `mqtt-client/nodejs` 
   2. Install dependencies `npm install`
   3. Run the application `npm start`