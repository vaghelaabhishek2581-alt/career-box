# Step 1: Use base image with Node
FROM node:18-alpine AS base

# Set working directory
WORKDIR /app

# Copy package files and install only production dependencies
COPY package.json package-lock.json ./
RUN npm install --production

# Copy the rest of the app
COPY . .

# Expose the backend port (adjust if needed)
EXPOSE 6001

# Run the app
CMD ["node", "server/index.js"]
