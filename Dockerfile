# One image, three processes (API, storefront, admin); compose.apps.yaml picks
# the start command per service. The same image serves every environment.
#
# Build it with `bun run koi build --<env> --docker`, which tags it
# koi-store:<env> and passes the build args below from the decrypted env file.
# The args have no defaults (plan R11): a missing one fails the build.
#
# Dependencies are baked and built into the image, so a container starts
# without writing to node_modules.

FROM node:22-bookworm-slim AS build

# Reuse the bun binary from the official image, same as the dev Dockerfile.
COPY --from=oven/bun:1.4.3 /usr/local/bin/bun /usr/local/bin/bun

RUN apt-get update \
 && apt-get install -y --no-install-recommends git ca-certificates \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY . .

# Install before any NODE_ENV=production: Next needs typescript/eslint from
# devDependencies to build. Fall back if bun.lock and the manifests disagree.
# @sementaraid/vue comes from GitHub Packages, so the install needs
# NODE_AUTH_TOKEN (.npmrc). It arrives as a build secret and stays out of the image.
RUN --mount=type=secret,id=node_auth_token,env=NODE_AUTH_TOKEN \
    bun install --frozen-lockfile \
 || (echo "[build] bun.lock out of sync; retrying with bun install" && bun install)

ENV NEXT_TELEMETRY_DISABLED=1

# Keep the API build out of production mode. scripts/bundle-dashboards.mjs
# exits non-zero when NODE_ENV=production and apps/admin|vendor have no dist;
# those Mercur panels are unused (D-002, D-004), so it should warn and skip.
# The API reads its env at runtime only.
RUN cd packages/api && bun run build

# Nuxt needs no build arg: nuxt.config.ts runtimeConfig.public is overridden at
# runtime by NUXT_PUBLIC_MEDUSA_* (compose.apps.yaml).
RUN cd apps/storefront-nuxt && NODE_ENV=production bun run build

# Declared after the shared steps so images for different environments reuse
# the install and the API and Nuxt builds from cache.
# admin-koi's next.config.ts inlines SITE_NAME as NEXT_PUBLIC_SITE_NAME, so it
# must be present at build time. BACKEND_INTERNAL_URL is read at runtime.
ARG SITE_NAME
RUN test -n "$SITE_NAME" || { echo "SITE_NAME build arg is required: set it in .env.<env> and build with bun run koi build --<env> --docker" >&2; exit 1; }
RUN cd apps/admin-koi && NODE_ENV=production bun run build


FROM node:22-bookworm-slim AS runtime

COPY --from=oven/bun:1.4.3 /usr/local/bin/bun /usr/local/bin/bun

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates \
 && rm -rf /var/lib/apt/lists/* \
 && groupadd -g 1001 app \
 && useradd -m -u 1001 -g 1001 -s /bin/bash app

ENV NODE_ENV=production \
    HOME=/home/app \
    NEXT_TELEMETRY_DISABLED=1

COPY --from=build --chown=1001:1001 /app /app

# Medusa's express loader serves baseDir/static at /static, and the local file
# provider writes private files to baseDir/private-uploads (medusa-config.ts).
# Both are named volumes in compose; Docker seeds a fresh volume from these dirs.
RUN mkdir -p /app/packages/api/static /app/packages/api/private-uploads \
 && chown -R 1001:1001 /app/packages/api/static /app/packages/api/private-uploads

USER app
WORKDIR /app/packages/api

EXPOSE 9000
CMD ["bun", "run", "start"]
