FROM docker.io/oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock .npmrc ./
RUN bun install --frozen-lockfile --ignore-scripts
COPY . .
RUN bun run build

FROM docker.io/library/caddy:2-alpine
LABEL org.opencontainers.image.source=https://github.com/ananaso/adavidson.us
# The official binary may bind ports below 1024 through a file capability. This image listens on 8080 and runs
# with every capability dropped, where that file capability stops the binary from starting at all.
RUN apk add --no-cache --virtual .setcap libcap && setcap -r /usr/bin/caddy && apk del .setcap
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/build /srv/site
ARG VERSION=dev
# Caddy keeps nothing worth keeping here; /tmp is the one place a read-only container can still write
ENV SITE_VERSION=$VERSION XDG_CONFIG_HOME=/tmp/config XDG_DATA_HOME=/tmp/data
USER 10001:10001
EXPOSE 8080
