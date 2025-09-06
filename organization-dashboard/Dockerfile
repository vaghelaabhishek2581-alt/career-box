# # Step 1: Build the Next.js app using glibc-compatible image
# FROM node:18-slim AS builder

# WORKDIR /app

# # Install dependencies
# COPY package.json package-lock.json ./
# RUN npm install

# # Copy rest of the app and build
# COPY . .
# RUN npm run build

# # Step 2: Run the built app using Alpine (for small size)
# FROM node:18-alpine

# WORKDIR /app

# # Add necessary packages for running glibc-compatible binaries (SWC, oxide)
# RUN apk add --no-cache libc6-compat

# # Copy build artifacts
# COPY --from=builder /app/public ./public
# COPY --from=builder /app/.next ./.next
# COPY --from=builder /app/node_modules ./node_modules
# COPY --from=builder /app/package.json ./package.json
# COPY --from=builder /app/next.config.js ./next.config.js
# ENV NEXT_IGNORE_SWCS true

# # Expose app port
# EXPOSE 3001

# ====================
# Step 1: Build stage
# ====================
FROM node:20.11-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

RUN npm run build


# ===========================
# Step 2: Production stage
# ===========================
FROM node:20.11-alpine AS runner

WORKDIR /app

COPY --from=builder /app/.next .next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3001

ENV NODE_ENV=BUSINESS-ENV
ENV PORT=3001

CMD ["npm", "start"]
