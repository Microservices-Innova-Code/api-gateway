# ========== DEPENDENCIES ==========
FROM node:20-alpine AS deps

WORKDIR /usr/src/app

COPY package.json package-lock.json ./

RUN npm ci


# ========== BUILDER ==========
FROM node:20-alpine AS build

WORKDIR /usr/src/app

COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY . .

RUN npm run build
RUN npm ci --omit=dev && npm cache clean --force


# ========== PROD IMAGE ==========
FROM node:20-alpine AS prod

WORKDIR /usr/src/app

RUN apk upgrade --no-cache

COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/dist ./dist

ENV NODE_ENV=production

USER node

EXPOSE 8000

CMD ["node", "dist/main.js"]