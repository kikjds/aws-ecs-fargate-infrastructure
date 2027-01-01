FROM node:26.13.1-alpine3.24 AS builder
WORKDIR /app
COPY package*.json .
RUN npm ci
COPY . .
RUN npm run build

FROM node:26.13.1-alpine3.24 AS production
WORKDIR /app
COPY package*.json .
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
RUN apk add --no-cache curl
CMD [ "npm", "run", "start" ]
