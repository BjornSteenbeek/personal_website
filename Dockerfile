FROM node:26-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS development
ARG USERID=1000
ARG GROUPID=1000
ENV npm_config_cache=/tmp/npm-cache
RUN mkdir -p /app/node_modules && chown -R ${USERID}:${GROUPID} /app
USER ${USERID}:${GROUPID}
COPY --chown=${USERID}:${GROUPID} package.json package-lock.json .npmrc ./
RUN npm ci
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]
