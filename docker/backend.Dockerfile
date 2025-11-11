# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY backend/package.json backend/package-lock.json* ./
RUN npm install --production --silent
COPY backend/ .
EXPOSE 3000
CMD ["node","index.js"]
