FROM node:20-slim

WORKDIR /app

RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
COPY prisma ./prisma

ENV DATABASE_URL="file:/app/data/dev.db"

RUN npm ci

COPY . .

ENV NODE_ENV=production

RUN npx prisma generate
RUN npm run build

EXPOSE 3000

CMD ["sh", "-c", "mkdir -p /app/data && npx prisma migrate deploy && npm run start -- -H 0.0.0.0 -p 3000"]
