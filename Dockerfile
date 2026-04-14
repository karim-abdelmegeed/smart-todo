FROM node:22-alpine

# Use /app instead of /dist to avoid confusion
WORKDIR /app

# Install dependencies first (better caching)
COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma generate

CMD ["npm", "run", "start:dev"]