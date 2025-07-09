#!/bin/bash

# QuackPond Backend Quick Deploy Script
# Builds and deploys the latest backend with all new features
# Usage: ./deploy.sh [dev|prod] [--quick] [--logs]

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
QUICK_MODE=false
SHOW_LOGS=false

# Parse arguments
for arg in "$@"; do
    case $arg in
        --quick)
            QUICK_MODE=true
            shift
            ;;
        --logs)
            SHOW_LOGS=true
            shift
            ;;
        dev|prod)
            ENVIRONMENT=$arg
            shift
            ;;
    esac
done

echo -e "${PURPLE}🚀 QuackPond Backend Quick Deploy${NC}"
echo -e "${PURPLE}=================================${NC}"
echo -e "${BLUE}Environment: $ENVIRONMENT${NC}"
echo -e "${BLUE}Quick Mode: $QUICK_MODE${NC}"
echo ""

# Make build script executable
chmod +x build-docker.sh

# Build and deploy
if [[ "$QUICK_MODE" == "true" ]]; then
    echo -e "${YELLOW}⚡ Quick deployment (using cache)...${NC}"
    ./build-docker.sh "$ENVIRONMENT"
else
    echo -e "${YELLOW}🔨 Full deployment (no cache)...${NC}"
    ./build-docker.sh "$ENVIRONMENT" --no-cache
fi

# Show logs if requested
if [[ "$SHOW_LOGS" == "true" ]]; then
    echo ""
    echo -e "${BLUE}📋 Container Logs:${NC}"
    docker-compose logs --tail=50 -f
fi

echo ""
echo -e "${GREEN}✅ Deployment completed!${NC}"
echo -e "${CYAN}🌐 Access your API at: http://localhost:8003${NC}"
