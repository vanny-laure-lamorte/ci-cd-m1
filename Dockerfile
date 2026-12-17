FROM node:20-alpine
WORKDIR /app

ARG ENVIRONMENT=development
ENV NODE_ENV=${ENVIRONMENT}

ENV CYPRESS_INSTALL_BINARY=0

COPY package*.json ./
RUN npm ci

COPY . .
EXPOSE 3000
CMD ["npm", "start"]