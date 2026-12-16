# Base stage for building the static files
FROM node:lts AS base
WORKDIR /app

# Install pnpm via npm (corepack not available on node:lts)
RUN npm install -g pnpm@12.15.0

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

# Runtime stage for serving the application
FROM nginx:mainline-alpine-slim AS runtime
COPY --from=base /app/dist /usr/share/nginx/html
EXPOSE 80

# Optional: gzip config for nginx (reduces bandwidth)
RUN printf "gzip on;\n  gzip_vary on;\n  gzip_min_length 1000;\n  gzip_types text/plain text/css application/json application/javascript text/xml application/xml+rss text/javascript;\n" > /etc/nginx/conf.d/gzip.conf
