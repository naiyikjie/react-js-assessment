# Backend Dockerfile
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files from parent directory
COPY ../package*.json ./

# Install dependencies
RUN npm install

# Copy server source code
COPY . .

# Expose port
EXPOSE 5000

# Start the application
CMD ["node", "server.js"]