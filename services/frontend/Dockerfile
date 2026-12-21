FROM node:26.13.1-alpine3.24 AS builder
WORKDIR /app
COPY package*.json .
RUN npm ci
COPY . .
RUN npm run build

FROM node:26.13.1-alpine3.24 AS production
WORKDIR /app
COPY package*.json .
COPY ./public ./public
RUN npm install --omit=dev
COPY --from=builder /app/.next ./.next
CMD [ "npm", "run", "start" ]