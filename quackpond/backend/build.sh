#!/bin/bash

# QuackPond Backend Docker Build Script
# Usage: ./build.sh [dev|prod]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default environment
ENVIRONMENT=${1:-dev}

echo -e "${BLUE}🦆 QuackPond Backend Docker Build Script${NC}"
echo -e "${BLUE}=========================================${NC}"

# Validate environment
if [[ "$ENVIRONMENT" != "dev" && "$ENVIRONMENT" != "prod" ]]; then
    echo -e "${RED}❌ Invalid environment: $ENVIRONMENT${NC}"
    echo -e "${YELLOW}Usage: ./build.sh [dev|prod]${NC}"
    exit 1
fi

echo -e "${YELLOW}📦 Building for environment: $ENVIRONMENT${NC}"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not running. Please start Docker and try again.${NC}"
    exit 1
fi

# Build the Docker image
echo -e "${BLUE}🔨 Building Docker image...${NC}"
docker build -f Dockerfile.local -t quackpond-backend:latest .

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Docker image built successfully!${NC}"
else
    echo -e "${RED}❌ Docker build failed!${NC}"
    exit 1
fi

# Stop existing containers
echo -e "${YELLOW}🛑 Stopping existing containers...${NC}"
if [ "$ENVIRONMENT" = "prod" ]; then
    docker-compose -f docker-compose.prod.yml down 2>/dev/null || true
else
    docker-compose down 2>/dev/null || true
fi

# Start the application
echo -e "${BLUE}🚀 Starting QuackPond Backend...${NC}"
if [ "$ENVIRONMENT" = "prod" ]; then
    docker-compose -f docker-compose.prod.yml up -d
else
    docker-compose up -d
fi

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ QuackPond Backend started successfully!${NC}"
    echo -e "${BLUE}📊 Container status:${NC}"
    docker-compose ps
    echo ""
    echo -e "${GREEN}🌐 API Documentation: http://localhost:8003/docs${NC}"
    echo -e "${GREEN}❤️  Health Check: http://localhost:8003/health${NC}"
    echo ""
    echo -e "${YELLOW}📝 To view logs: docker-compose logs -f${NC}"
    echo -e "${YELLOW}🛑 To stop: docker-compose down${NC}"
else
    echo -e "${RED}❌ Failed to start QuackPond Backend!${NC}"
    exit 1
fi
