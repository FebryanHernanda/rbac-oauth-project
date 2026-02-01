FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

RUN npm install -g ts-node typescript nodemon

COPY . .

EXPOSE 5000

CMD ["nodemon"]