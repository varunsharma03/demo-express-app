FROM node:24.6.0-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD [ "node","src/index.js" ]
