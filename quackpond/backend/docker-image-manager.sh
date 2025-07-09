#!/bin/bash

# 🐳 QuackPond Backend Docker Image Manager
# Manages Docker image saving, loading, and versioning

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
IMAGE_NAME="quackpond-backend"
BACKUP_DIR="./docker-images"
DATE_STAMP=$(date +%Y%m%d-%H%M%S)

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Function to display usage
show_usage() {
    echo -e "${BLUE}🐳 QuackPond Backend Docker Image Manager${NC}"
    echo "=============================================="
    echo ""
    echo "Usage: $0 [COMMAND] [OPTIONS]"
    echo ""
    echo "Commands:"
    echo "  save [TAG]     Save Docker image to tar file"
    echo "  load FILE      Load Docker image from tar file"
    echo "  list           List available Docker images"
    echo "  backup         Create timestamped backup of all images"
    echo "  clean          Remove old backup files (keep last 5)"
    echo "  export         Export all images to backup directory"
    echo "  help           Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 save latest                    # Save latest image"
    echo "  $0 save v1.0.0                   # Save specific version"
    echo "  $0 load quackpond-backend.tar    # Load image from file"
    echo "  $0 backup                        # Backup all images"
    echo "  $0 list                          # List all images"
}

# Function to save Docker image
save_image() {
    local tag=${1:-latest}
    local filename="${IMAGE_NAME}-${tag}.tar"
    
    echo -e "${BLUE}💾 Saving Docker image: ${IMAGE_NAME}:${tag}${NC}"
    
    if docker image inspect "${IMAGE_NAME}:${tag}" >/dev/null 2>&1; then
        docker save -o "$filename" "${IMAGE_NAME}:${tag}"
        echo -e "${GREEN}✅ Image saved successfully: $filename${NC}"
        echo -e "${YELLOW}📊 File size: $(ls -lh "$filename" | awk '{print $5}')${NC}"
    else
        echo -e "${RED}❌ Error: Image ${IMAGE_NAME}:${tag} not found${NC}"
        exit 1
    fi
}

# Function to load Docker image
load_image() {
    local filename="$1"
    
    if [[ -z "$filename" ]]; then
        echo -e "${RED}❌ Error: Please specify a tar file to load${NC}"
        exit 1
    fi
    
    if [[ ! -f "$filename" ]]; then
        echo -e "${RED}❌ Error: File $filename not found${NC}"
        exit 1
    fi
    
    echo -e "${BLUE}📥 Loading Docker image from: $filename${NC}"
    docker load -i "$filename"
    echo -e "${GREEN}✅ Image loaded successfully${NC}"
}

# Function to list Docker images
list_images() {
    echo -e "${BLUE}📋 Available QuackPond Docker Images:${NC}"
    echo "================================================"
    docker images | grep -E "(REPOSITORY|quackpond|backend.*quackpond)" || echo "No QuackPond images found"
    
    echo ""
    echo -e "${BLUE}📁 Saved Image Files:${NC}"
    echo "====================="
    if ls *.tar >/dev/null 2>&1; then
        ls -lh *.tar
    else
        echo "No saved image files found"
    fi
}

# Function to backup all images
backup_all() {
    echo -e "${BLUE}🔄 Creating backup of all QuackPond images...${NC}"
    
    # Get all QuackPond related images
    local images=$(docker images --format "{{.Repository}}:{{.Tag}}" | grep quackpond || true)
    
    if [[ -z "$images" ]]; then
        echo -e "${YELLOW}⚠️  No QuackPond images found to backup${NC}"
        return
    fi
    
    for image in $images; do
        local clean_name=$(echo "$image" | sed 's/:/-/g' | sed 's/\//-/g')
        local backup_file="${BACKUP_DIR}/${clean_name}-${DATE_STAMP}.tar"
        
        echo -e "${BLUE}💾 Backing up: $image${NC}"
        docker save -o "$backup_file" "$image"
        echo -e "${GREEN}✅ Saved: $backup_file${NC}"
    done
    
    echo -e "${GREEN}🎉 Backup completed successfully!${NC}"
}

# Function to clean old backups
clean_backups() {
    echo -e "${BLUE}🧹 Cleaning old backup files...${NC}"
    
    if [[ ! -d "$BACKUP_DIR" ]]; then
        echo -e "${YELLOW}⚠️  Backup directory not found${NC}"
        return
    fi
    
    # Keep only the 5 most recent backups for each image type
    find "$BACKUP_DIR" -name "*.tar" -type f -printf '%T@ %p\n' | \
    sort -rn | \
    awk '{print $2}' | \
    tail -n +6 | \
    while read file; do
        echo -e "${YELLOW}🗑️  Removing old backup: $(basename "$file")${NC}"
        rm -f "$file"
    done
    
    echo -e "${GREEN}✅ Cleanup completed${NC}"
}

# Function to export all current images
export_all() {
    echo -e "${BLUE}📤 Exporting all current images to backup directory...${NC}"
    
    # Save latest production image
    if docker image inspect "${IMAGE_NAME}:latest" >/dev/null 2>&1; then
        docker save -o "${BACKUP_DIR}/${IMAGE_NAME}-latest-${DATE_STAMP}.tar" "${IMAGE_NAME}:latest"
        echo -e "${GREEN}✅ Exported: ${IMAGE_NAME}:latest${NC}"
    fi
    
    # Save local development image
    if docker image inspect "${IMAGE_NAME}:local" >/dev/null 2>&1; then
        docker save -o "${BACKUP_DIR}/${IMAGE_NAME}-local-${DATE_STAMP}.tar" "${IMAGE_NAME}:local"
        echo -e "${GREEN}✅ Exported: ${IMAGE_NAME}:local${NC}"
    fi
    
    echo -e "${GREEN}🎉 Export completed!${NC}"
}

# Main script logic
case "${1:-help}" in
    save)
        save_image "$2"
        ;;
    load)
        load_image "$2"
        ;;
    list)
        list_images
        ;;
    backup)
        backup_all
        ;;
    clean)
        clean_backups
        ;;
    export)
        export_all
        ;;
    help|--help|-h)
        show_usage
        ;;
    *)
        echo -e "${RED}❌ Unknown command: $1${NC}"
        echo ""
        show_usage
        exit 1
        ;;
esac
