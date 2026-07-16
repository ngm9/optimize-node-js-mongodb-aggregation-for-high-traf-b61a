FROM node:18-alpine
LABEL maintainer="Technical Architect"

WORKDIR /root/task

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

EXPOSE 3000
CMD ["npm", "start"]
