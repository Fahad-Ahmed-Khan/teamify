# Use official Node.js 20 image (Alpine for smaller size)
FROM node:20-alpine

# Set working directory
WORKDIR /usr/src/app

# Install build dependencies (for native modules)
RUN apk add --no-cache --virtual .gyp python3 make g++

# Copy package files first for better caching
COPY package*.json ./

# Install dependencies (including devDependencies for development)
RUN npm install --include=dev

# Copy all source files
COPY . .

# Expose backend port
EXPOSE 8000

# Start development server using your dev script
CMD ["npm", "run", "dev"]