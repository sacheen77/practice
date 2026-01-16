# =========================
# Build stage
# =========================
FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy source
COPY . .

# =========================
# Runtime stage
# =========================
FROM node:20-alpine

WORKDIR /app

# Copy only required files
COPY --from=build /app /app

# Use non-root user (security best practice)
RUN addgroup -S app && adduser -S app -G app
USER app

EXPOSE 5000

CMD ["node", "server.js"]
