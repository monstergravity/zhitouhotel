#!/bin/bash

# QuackPond Backend Docker Build Script - Latest Version
# Includes: User ID persistence, Challenge sharing codes, Avatar unlocking, Water reminders
# Usage: ./build-docker.sh [dev|prod] [--push] [--no-cache]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Default values
ENVIRONMENT=${1:-dev}
PUSH_IMAGE=false
NO_CACHE=false
IMAGE_NAME="quackpond-backend"
VERSION=$(date +%Y%m%d-%H%M%S)

# Parse arguments
for arg in "$@"; do
    case $arg in
        --push)
            PUSH_IMAGE=true
            shift
            ;;
        --no-cache)
            NO_CACHE=true
            shift
            ;;
        dev|prod)
            ENVIRONMENT=$arg
            shift
            ;;
    esac
done

echo -e "${BLUE}🦆 QuackPond Backend Docker Build Script - Latest Version${NC}"
echo -e "${BLUE}==========================================================${NC}"
echo -e "${PURPLE}✨ Features included:${NC}"
echo -e "${CYAN}   • Enhanced User ID persistence with multi-backup${NC}"
echo -e "${CYAN}   • Challenge sharing codes (8-digit)${NC}"
echo -e "${CYAN}   • Avatar unlocking system (15 avatars)${NC}"
echo -e "${CYAN}   • Water reminder notifications${NC}"
echo -e "${CYAN}   • MongoDB integration with all latest APIs${NC}"
echo ""

# Validate environment
if [[ "$ENVIRONMENT" != "dev" && "$ENVIRONMENT" != "prod" ]]; then
    echo -e "${RED}❌ Invalid environment: $ENVIRONMENT${NC}"
    echo -e "${YELLOW}Usage: ./build-docker.sh [dev|prod] [--push] [--no-cache]${NC}"
    exit 1
fi

echo -e "${YELLOW}📦 Building for environment: $ENVIRONMENT${NC}"
echo -e "${YELLOW}🏷️  Version: $VERSION${NC}"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not running. Please start Docker and try again.${NC}"
    exit 1
fi

# Check if we're in the correct directory
if [[ ! -f "mongodb_server.py" ]]; then
    echo -e "${RED}❌ mongodb_server.py not found. Please run this script from the backend directory.${NC}"
    exit 1
fi

# Show current git status
if command -v git &> /dev/null && [[ -d ../.git ]]; then
    echo -e "${BLUE}📋 Current Git Status:${NC}"
    cd ..
    git log --oneline -5
    cd backend
    echo ""
fi

# Build arguments
BUILD_ARGS=""
if [[ "$NO_CACHE" == "true" ]]; then
    BUILD_ARGS="--no-cache"
fi

# Set image tags
if [[ "$ENVIRONMENT" == "prod" ]]; then
    IMAGE_TAG="$IMAGE_NAME:latest"
    IMAGE_TAG_VERSION="$IMAGE_NAME:$VERSION"
else
    IMAGE_TAG="$IMAGE_NAME:dev"
    IMAGE_TAG_VERSION="$IMAGE_NAME:dev-$VERSION"
fi

# Build the Docker image
echo -e "${BLUE}🔨 Building Docker image...${NC}"
echo -e "${CYAN}   Image: $IMAGE_TAG${NC}"
echo -e "${CYAN}   Version: $IMAGE_TAG_VERSION${NC}"

docker build $BUILD_ARGS \
    -t "$IMAGE_TAG" \
    -t "$IMAGE_TAG_VERSION" \
    --build-arg BUILD_DATE=$(date -u +'%Y-%m-%dT%H:%M:%SZ') \
    --build-arg VERSION=$VERSION \
    --build-arg ENVIRONMENT=$ENVIRONMENT \
    .

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Docker image built successfully!${NC}"
else
    echo -e "${RED}❌ Docker build failed!${NC}"
    exit 1
fi

# Show image information
echo -e "${BLUE}📊 Image Information:${NC}"
docker images | grep "$IMAGE_NAME" | head -5

# Test the image
echo -e "${BLUE}🧪 Testing the Docker image...${NC}"
CONTAINER_ID=$(docker run -d -p 8004:8003 "$IMAGE_TAG")

# Wait for container to start
sleep 5

# Check if container is running
if docker ps | grep -q "$CONTAINER_ID"; then
    echo -e "${GREEN}✅ Container started successfully!${NC}"
    
    # Test health endpoint
    if curl -f http://localhost:8004/health > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Health check passed!${NC}"
    else
        echo -e "${YELLOW}⚠️  Health check failed, but container is running${NC}"
    fi
    
    # Stop test container
    docker stop "$CONTAINER_ID" > /dev/null
    docker rm "$CONTAINER_ID" > /dev/null
    echo -e "${BLUE}🧹 Test container cleaned up${NC}"
else
    echo -e "${RED}❌ Container failed to start!${NC}"
    docker logs "$CONTAINER_ID"
    docker rm "$CONTAINER_ID" > /dev/null
    exit 1
fi

# Push to registry if requested
if [[ "$PUSH_IMAGE" == "true" ]]; then
    echo -e "${BLUE}📤 Pushing image to registry...${NC}"
    docker push "$IMAGE_TAG"
    docker push "$IMAGE_TAG_VERSION"
    echo -e "${GREEN}✅ Image pushed successfully!${NC}"
fi

# Stop existing containers
echo -e "${YELLOW}🛑 Stopping existing containers...${NC}"
if [[ "$ENVIRONMENT" == "prod" ]]; then
    docker-compose -f docker-compose.prod.yml down 2>/dev/null || true
else
    docker-compose down 2>/dev/null || true
fi

# Start the application
echo -e "${BLUE}🚀 Starting QuackPond Backend...${NC}"
if [[ "$ENVIRONMENT" == "prod" ]]; then
    if [[ -f "docker-compose.prod.yml" ]]; then
        docker-compose -f docker-compose.prod.yml up -d
    else
        echo -e "${YELLOW}⚠️  docker-compose.prod.yml not found, using default compose file${NC}"
        docker-compose up -d
    fi
else
    docker-compose up -d
fi

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ QuackPond Backend started successfully!${NC}"
    echo ""
    echo -e "${BLUE}📊 Container Status:${NC}"
    docker-compose ps
    echo ""
    echo -e "${GREEN}🌐 API Documentation: http://localhost:8003/docs${NC}"
    echo -e "${GREEN}❤️  Health Check: http://localhost:8003/health${NC}"
    echo -e "${GREEN}🔍 API Status: http://localhost:8003/api/v1/status${NC}"
    echo ""
    echo -e "${PURPLE}🎯 Latest Features Available:${NC}"
    echo -e "${CYAN}   • POST /api/v1/challenges/create - Create challenge with share code${NC}"
    echo -e "${CYAN}   • POST /api/v1/challenges/join-by-code - Join challenge by code${NC}"
    echo -e "${CYAN}   • GET /api/v1/challenges/by-code/{code} - Get challenge info${NC}"
    echo -e "${CYAN}   • GET /api/v1/users/{user_id}/streak - Get user streak data${NC}"
    echo ""
    echo -e "${YELLOW}📝 Useful Commands:${NC}"
    echo -e "${CYAN}   View logs: docker-compose logs -f${NC}"
    echo -e "${CYAN}   Stop: docker-compose down${NC}"
    echo -e "${CYAN}   Restart: docker-compose restart${NC}"
    echo -e "${CYAN}   Shell access: docker-compose exec quackpond-backend bash${NC}"
else
    echo -e "${RED}❌ Failed to start QuackPond Backend!${NC}"
    echo -e "${YELLOW}📝 Check logs: docker-compose logs${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}🎉 Build and deployment completed successfully!${NC}"
echo -e "${BLUE}📦 Image: $IMAGE_TAG${NC}"
echo -e "${BLUE}🏷️  Version: $IMAGE_TAG_VERSION${NC}"
