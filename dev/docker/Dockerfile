FROM node:26-alpine AS base
WORKDIR /var/www
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS development
ARG USERID=1000
ARG GROUPID=1000
ENV npm_config_cache=/tmp/npm-cache
RUN mkdir -p /var/www/node_modules && chown -R ${USERID}:${GROUPID} /var/www
USER ${USERID}:${GROUPID}
COPY --chown=${USERID}:${GROUPID} package.json package-lock.json .npmrc ./
RUN npm ci
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]

FROM base AS dependencies
COPY package.json package-lock.json .npmrc ./
RUN npm ci

FROM base AS builder
COPY --from=dependencies /var/www/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS production
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
COPY --from=builder --chown=node:node /var/www/.next/standalone ./
COPY --from=builder --chown=node:node /var/www/.next/static ./.next/static
COPY --from=dependencies --chown=node:node /var/www/node_modules/drizzle-orm ./node_modules/drizzle-orm
COPY --from=dependencies --chown=node:node /var/www/node_modules/postgres ./node_modules/postgres
COPY --chown=node:node drizzle ./drizzle
COPY --chown=node:node src/database/migrate.mts src/database/readDatabaseUrl.ts ./database/
USER node
EXPOSE 3000
CMD ["sh", "-c", "node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON database/migrate.mts && exec node server.js"]
