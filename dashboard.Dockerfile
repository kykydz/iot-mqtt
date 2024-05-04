# Use a lightweight Node.js base image
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (or yarn.lock)
COPY mqtt-client/iot-dashboard/package*.json ./

# Install dependencies (in /app)
RUN npm install

# Copy the rest of the application files
COPY mqtt-client/iot-dashboard/ .

# Build the React application for production (replace with your build command if different)
RUN npm run build

# Use a smaller Node.js image for the final image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# to serve static file
RUN npm install -g serve

# Copy only the production build files from the builder stage
COPY --from=builder /app/build build

# Expose port (adjust if needed)

# Start the React application (replace with your start command if different)
# CMD [ "npm", "start" ]
