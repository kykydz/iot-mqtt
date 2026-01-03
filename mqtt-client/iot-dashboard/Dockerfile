# Use a lightweight Node.js base image
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Build the React application for production
RUN npm run build

# Use a smaller Node.js image for the final image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install serve to serve static files
RUN npm install -g serve

# Copy only the production build files from the builder stage
COPY --from=builder /app/build ./build

# Expose port
EXPOSE 3000

# Serve the React application
CMD ["serve", "-s", "build"]
