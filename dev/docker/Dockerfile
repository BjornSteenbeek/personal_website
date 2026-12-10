# ==================================
# Base stage
# The Node.js image every other stage starts from.
# ==================================

FROM node:26-alpine AS base

WORKDIR /var/www

ENV NEXT_TELEMETRY_DISABLED=1

# ==================================
# Development stage
# Used by dev/docker/docker-compose.yml. The project folder is mounted
# into /var/www, and Compose runs the container as the host user and
# installs the packages before starting next dev.
# ==================================

FROM base AS development

# The host user has no home directory in the image, so npm caches under
# /tmp, which any user can write to.
ENV npm_config_cache=/tmp/npm
ENV npm_config_update_notifier=false

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]

# ==================================
# Dependencies stage
# Installs the exact packages from package-lock.json for the build.
# ==================================

FROM base AS dependencies

COPY package.json package-lock.json .npmrc ./
RUN npm ci

# ==================================
# Builder stage
# Builds the site into Next's standalone output (.next/standalone).
# ==================================

FROM base AS builder

COPY --from=dependencies /var/www/node_modules ./node_modules
COPY . .
RUN npm run build

# ==================================
# Production stage
# The image the release pipeline pushes to GHCR. It holds only the
# standalone output, the static files, the public folder and what the startup migrations
# and seeders need, and runs as the non-root node user.
# ==================================

FROM base AS production

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=builder --chown=node:node /var/www/.next/standalone ./
COPY --from=builder --chown=node:node /var/www/.next/static ./.next/static
COPY --from=builder --chown=node:node /var/www/public ./public
COPY --from=dependencies --chown=node:node /var/www/node_modules/drizzle-orm ./node_modules/drizzle-orm
COPY --from=dependencies --chown=node:node /var/www/node_modules/postgres ./node_modules/postgres
COPY --chown=node:node drizzle ./drizzle
COPY --chown=node:node src/database/migrate.mts src/database/seed.mts src/database/readDatabaseUrl.ts ./database/
COPY --chown=node:node src/database/seeding/runPendingSeeders.ts src/database/seeding/loadSeeders.ts src/database/seeding/listSeederFileNames.ts src/database/seeding/postgresSeederRecords.ts ./database/seeding/
COPY --chown=node:node src/database/seeders ./database/seeders

USER node

EXPOSE 3000

# Apply the pending migrations first, then run the pending seeders; when
# either fails, the container stops instead of serving the site.
CMD ["sh", "-c", "node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON database/migrate.mts && node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON database/seed.mts && exec node server.js"]
