FROM node:18.20-alpine AS build-step
RUN mkdir -p /app
WORKDIR /app
COPY package.json /app/
COPY src/vendors /app/src/vendors

RUN npm install
COPY . /app
RUN npm run build-local

FROM nginx:1.25.5-alpine
COPY --from=build-step /app/dist/frontend-sehati /usr/share/nginx/html
COPY ./nginx-custom.conf /etc/nginx/conf.d/default.conf
RUN find /usr/share/nginx/html -type f -print0 | xargs -0r gzip -k
