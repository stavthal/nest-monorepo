FROM node:20

WORKDIR /app

ENV CI=true

# Copy workspace files needed for deps resolution
COPY package.json pnpm-lock.yaml ./
COPY tsconfig* ./
COPY nest-cli.json ./

# Install pnpm
RUN npm install -g pnpm

# Install only production deps
RUN pnpm install --prod

# Copy the full project
COPY . .

# Build gateway only
RUN pnpm build gateway

CMD ["node", "dist/apps/gateway/main.js"]
