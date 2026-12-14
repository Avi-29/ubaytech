# syntax=docker/dockerfile:1
# Production image for the Ubaytech website (Next.js standalone output).
#   docker build -t ubaytech --build-arg NEXT_PUBLIC_SITE_URL=https://example.com .
#   docker run -p 3000:3000 -e RESEND_API_KEY=... -e CONTACT_TO_EMAIL=... ubaytech

FROM node:24-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# 1) Install dependencies
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# 2) Build. NEXT_PUBLIC_* values are inlined at build time, so pass them as build args.
FROM base AS builder
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_CONTACT_EMAIL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_CONTACT_EMAIL=$NEXT_PUBLIC_CONTACT_EMAIL \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 3) Minimal runtime
FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
# Runtime secrets (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL) are passed with -e / your host's env settings.
CMD ["node", "server.js"]
