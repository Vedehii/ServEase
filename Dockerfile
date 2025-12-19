# Stage 1: Build the frontend
FROM node:20-alpine as frontend-builder

WORKDIR /app/client

COPY app/client/package*.json ./
RUN npm install

COPY app/client/ ./
RUN npm run build

# Stage 2: Setup the backend
FROM node:20-alpine

WORKDIR /app

COPY app/server/package*.json ./
RUN npm install

COPY app/server/ ./

# Copy built frontend from the previous stage
COPY --from=frontend-builder /app/client/dist ./client/dist

EXPOSE 5000

CMD ["npm", "start"]
