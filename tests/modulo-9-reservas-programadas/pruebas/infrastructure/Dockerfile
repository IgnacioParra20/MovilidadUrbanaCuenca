FROM node:22-alpine
WORKDIR /app/modulo-9-reservas-programadas
COPY modulo-9-reservas-programadas/package.json modulo-9-reservas-programadas/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY modulo-9-reservas-programadas/ ./
COPY tests/ /app/tests/
RUN npm run db:generate
CMD ["sh", "-c", "npm run db:migrate:deploy && npm run test:infrastructure:only"]
