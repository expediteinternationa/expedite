# syntax=docker/dockerfile:1

# ---- Stage 1: build the static site ----
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Only NEXT_PUBLIC_* values are baked into the static files (never put secrets here).
ARG NEXT_PUBLIC_SITE_URL=https://www.expediteintl.in
ARG NEXT_PUBLIC_WHATSAPP_NUMBER=919432200828
ARG NEXT_PUBLIC_FORM_ENDPOINT=
ARG NEXT_PUBLIC_WEB3FORMS_KEY=
ARG NEXT_PUBLIC_CF_ANALYTICS_TOKEN=
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_WHATSAPP_NUMBER=$NEXT_PUBLIC_WHATSAPP_NUMBER \
    NEXT_PUBLIC_FORM_ENDPOINT=$NEXT_PUBLIC_FORM_ENDPOINT \
    NEXT_PUBLIC_WEB3FORMS_KEY=$NEXT_PUBLIC_WEB3FORMS_KEY \
    NEXT_PUBLIC_CF_ANALYTICS_TOKEN=$NEXT_PUBLIC_CF_ANALYTICS_TOKEN \
    NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ---- Stage 2: serve it with unprivileged nginx (non-root, port 8080) ----
FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /app/out /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
