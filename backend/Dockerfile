FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Copy system-prompt.md from root
COPY ../system-prompt.md ./

EXPOSE 3002

CMD ["npm", "run", "start:dev"]
