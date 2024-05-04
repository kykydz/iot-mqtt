# Use a lightweight Node.js base image
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy files to volume
COPY mqtt-client/client-definition.json ./mqtt-client/client-definition.json
COPY mqtt-client/simulated-device-nodejs/package*.json ./mqtt-client/simulated-device-nodejs/

# Install dependencies (in /clients)
WORKDIR /app/mqtt-client/simulated-device-nodejs
RUN npm install

# # Copy the rest of the source code
COPY mqtt-client/simulated-device-nodejs/ .

# # Build the TypeScript project (assuming build script compiles to "build" folder)
RUN npm run build

# # # Switch to a slim runtime image
FROM node:18-alpine

# # # Copy only the built application
COPY --from=builder /app/mqtt-client/client-definition.json /app/mqtt-client/
COPY --from=builder /app/mqtt-client/simulated-device-nodejs/build /app/mqtt-client/simulated-device-nodejs
COPY --from=builder /app/mqtt-client/simulated-device-nodejs/node_modules /app/mqtt-client/simulated-device-nodejs/node_modules

# # # Set working directory
WORKDIR /app/mqtt-client/simulated-device-nodejs

# Define the command to run the application
# CMD [ "node", "simulated-controller.app.js" ]
