# syntax=docker/dockerfile:1

# --- Build stage ---
FROM node:22-alpine AS build
WORKDIR /app

# Vite inlines VITE_* values into the bundle at build time, so the CMS URL must
# be supplied here as a build arg. Setting it at container start has no effect.
ARG VITE_STRAPI_URL=https://cms.tajreed.ly
ENV VITE_STRAPI_URL=$VITE_STRAPI_URL

COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .
RUN npm run build

# --- Serve stage ---
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
