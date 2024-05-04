# Use a lightweight Node.js base image
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if present)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the source code
COPY . .

# Build the TypeScript project (assuming build script compiles to "build" folder)
RUN npm run build

# Switch to a slim runtime image
FROM node:18-alpine

# Copy only the built application
COPY --from=builder /app/build /app
COPY --from=builder /app/mqtt-client/simulated-device-nodejs/node_modules /app/node_modules

# Set working directory
WORKDIR /app

# Define the command to run the application
# CMD [ "node", "build/simulated-controller.app.js" ]
