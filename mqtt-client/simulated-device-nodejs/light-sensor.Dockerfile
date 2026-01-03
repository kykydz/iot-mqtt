# Use a lightweight Node.js base image
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY simulated-device-nodejs/package*.json ./

# Install dependencies
RUN npm install

# Copy application code and shared config
COPY simulated-device-nodejs/ .
COPY client-definition.json ../client-definition.json

# Build the TypeScript project
RUN npm run build

# Switch to a slim runtime image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy built application and dependencies
COPY --from=builder /app/build ./build
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/../client-definition.json ../client-definition.json

# Run the sensor application
CMD ["node", "build/simulated-sensor.app.js"]
