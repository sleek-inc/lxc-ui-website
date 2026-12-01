# syntax=docker/dockerfile:1

# Build the static site. The builder is Debian slim rather than Alpine so the
# native bindings npm installs match the glibc ones in package-lock.json.
FROM node:22.23-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Serve dist/ with nginx. Nothing from Node ships in the final image.
FROM nginx:1.31-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1
