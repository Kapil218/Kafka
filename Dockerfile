FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Default command → producer API
CMD ["node", "server.js"]
