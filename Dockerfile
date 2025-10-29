FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy TypeScript source and config
COPY tsconfig.json ./
COPY src ./src

# Build TypeScript
RUN npm run build

# Copy static files
COPY index.html ./

# Create directory for database
RUN mkdir -p /app/data

# Expose port
EXPOSE 5000

# Start the application
CMD ["npm", "start"]
