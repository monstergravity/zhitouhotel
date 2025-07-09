# 🐳 QuackPond Backend Docker Images

This document provides information about saved Docker images and how to manage them.

## 📦 Saved Images

### Current Saved Images
```
quackpond-backend-latest.tar           # Latest production build
quackpond-backend-local-dev.tar        # Local development build  
quackpond-backend-v1.0.0-20250708.tar  # Versioned production build
```

### Image Details
- **Size**: ~205MB each
- **Base**: Python 3.9-slim (local) / Python 3.11-slim (production)
- **Architecture**: linux/amd64
- **Created**: July 8, 2025

## 🛠️ Image Management

### Using the Image Manager Script
```bash
# Make script executable
chmod +x docker-image-manager.sh

# List all available images
./docker-image-manager.sh list

# Save current latest image
./docker-image-manager.sh save latest

# Load an image from file
./docker-image-manager.sh load quackpond-backend-latest.tar

# Backup all images with timestamp
./docker-image-manager.sh backup

# Export all current images
./docker-image-manager.sh export

# Clean old backup files (keep last 5)
./docker-image-manager.sh clean
```

### Manual Commands

#### Save Images
```bash
# Save latest production image
docker save -o quackpond-backend-latest.tar quackpond-backend:latest

# Save with version tag
docker save -o quackpond-backend-v1.0.0.tar quackpond-backend:v1.0.0

# Save local development image
docker save -o quackpond-backend-local.tar quackpond-backend:local
```

#### Load Images
```bash
# Load image from tar file
docker load -i quackpond-backend-latest.tar

# Verify loaded image
docker images | grep quackpond
```

#### Tag Images
```bash
# Create version tag
docker tag quackpond-backend:latest quackpond-backend:v1.0.0

# Create backup tag
docker tag quackpond-backend:latest quackpond-backend:backup-$(date +%Y%m%d)
```

## 📋 Image Inventory

### Production Images
| Tag | Description | Use Case |
|-----|-------------|----------|
| `latest` | Current production build | Production deployment |
| `v1.0.0-20250708` | Versioned release | Stable deployment |

### Development Images
| Tag | Description | Use Case |
|-----|-------------|----------|
| `local` | Local development build | Development/testing |

## 🚀 Deployment from Saved Images

### Load and Run Production Image
```bash
# 1. Load the image
docker load -i quackpond-backend-latest.tar

# 2. Verify image is loaded
docker images | grep quackpond-backend

# 3. Run the container
docker run -d \
  --name quackpond-backend \
  -p 8003:8003 \
  -e HOST=0.0.0.0 \
  -e PORT=8003 \
  quackpond-backend:latest

# 4. Check health
curl http://localhost:8003/health
```

### Load and Run with Docker Compose
```bash
# 1. Load the image
docker load -i quackpond-backend-latest.tar

# 2. Start with compose
docker-compose up -d

# 3. Check status
docker-compose ps
```

## 📤 Sharing Images

### Transfer to Another Machine
```bash
# 1. Copy tar file to target machine
scp quackpond-backend-latest.tar user@target-machine:/path/to/destination/

# 2. On target machine, load the image
docker load -i quackpond-backend-latest.tar

# 3. Run the container
docker run -d -p 8003:8003 quackpond-backend:latest
```

### Upload to Registry (Optional)
```bash
# Tag for registry
docker tag quackpond-backend:latest your-registry.com/quackpond-backend:latest

# Push to registry
docker push your-registry.com/quackpond-backend:latest
```

## 🔄 Version Management

### Creating New Versions
```bash
# Build new version
./build.sh prod

# Tag with version
docker tag quackpond-backend:latest quackpond-backend:v1.1.0

# Save versioned image
docker save -o quackpond-backend-v1.1.0.tar quackpond-backend:v1.1.0
```

### Rollback to Previous Version
```bash
# Load previous version
docker load -i quackpond-backend-v1.0.0-20250708.tar

# Stop current container
docker-compose down

# Tag as latest
docker tag quackpond-backend:v1.0.0-20250708 quackpond-backend:latest

# Start with previous version
docker-compose up -d
```

## 🧹 Cleanup

### Remove Old Images
```bash
# Remove unused images
docker image prune

# Remove specific image
docker rmi quackpond-backend:old-tag

# Remove all QuackPond images
docker images | grep quackpond | awk '{print $3}' | xargs docker rmi
```

### Clean Saved Files
```bash
# Remove old tar files (keep recent ones)
ls -t *.tar | tail -n +4 | xargs rm -f

# Or use the manager script
./docker-image-manager.sh clean
```

## 📊 Image Information

### Check Image Details
```bash
# Inspect image
docker inspect quackpond-backend:latest

# Check image history
docker history quackpond-backend:latest

# Check image size
docker images quackpond-backend
```

### Verify Image Integrity
```bash
# Check if image loads correctly
docker load -i quackpond-backend-latest.tar

# Test run
docker run --rm quackpond-backend:latest python --version
```

## 🔐 Security Notes

- Saved image files contain the complete application
- Store tar files securely if they contain sensitive data
- Regularly update base images for security patches
- Use specific version tags for production deployments

## 📝 Best Practices

1. **Version Tagging**: Always tag images with version numbers
2. **Regular Backups**: Create timestamped backups before major changes
3. **Clean Storage**: Regularly clean old images and files
4. **Documentation**: Keep track of what each image contains
5. **Testing**: Always test loaded images before production use

---

**Need help?** Use `./docker-image-manager.sh help` for quick reference!
