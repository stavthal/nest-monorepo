FROM node:20

WORKDIR /app

ENV CI=true

COPY package.json pnpm-lock.yaml ./
COPY tsconfig* ./
COPY nest-cli.json ./

RUN npm install -g pnpm
RUN pnpm install --prod

COPY . .

RUN pnpm build authentication

CMD ["node", "dist/apps/authentication/main.js"]
