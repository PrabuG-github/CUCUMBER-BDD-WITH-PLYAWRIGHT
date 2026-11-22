# Base image with Node.js LTS on Debian Bookworm
FROM node:20-bookworm-slim

# Set working directory inside container
WORKDIR /app 


# Install required system tools and SSL certificates
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Copy package descriptors first to take advantage of Docker layer caching
COPY package*.json ./

# Install project dependencies
RUN npm ci

# Install Playwright browser binaries along with required Linux OS dependencies
# Installs Chromium by default (add 'firefox' and 'webkit' if running cross-browser suites)
RUN npx playwright install --with-deps chromium

# Copy framework configurations and source code
COPY tsconfig.json cucumber.js ./
COPY .env.example ./.env
COPY src ./src

# Create artifact directories for test execution outputs
RUN mkdir -p reports/screenshots reports/traces reports/videos logs

# Configure default runtime environment variables
ENV CI=true \
    BROWSER=chromium \
    HEADLESS=true \
    DEFAULT_TIMEOUT=30000 \
    LOG_LEVEL=info

# Default execution command
CMD ["npm", "test"]
