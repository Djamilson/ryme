# our base image
FROM alpine:latest

# specify the port number the container should expose
EXPOSE 3336
EXPOSE 80

# User user as root
USER root

# Create App
RUN mkdir /app
#RUN mkdir -p /etc/letsencrypt

# Installing Services
RUN apk update
RUN apk add bash
RUN apk add --no-cache curl
RUN apk add openrc
RUN mkdir /run/openrc && touch /run/openrc/softlevel
RUN rc-status

# NGinx
RUN apk add nginx
RUN rc-update add nginx

# Nodejs
RUN apk add nodejs
RUN apk add npm
RUN npm i -g npm
RUN npm i -g pm2

# Update and install essential packages
RUN apk add python3 certbot py3-pip
