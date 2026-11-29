FROM node:24-alpine

WORKDIR /app

COPY report.js

ENTRYPOINT ["node", "report.js"]