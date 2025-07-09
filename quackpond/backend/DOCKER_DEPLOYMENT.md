# 🦆 QuackPond Backend Docker Deployment Guide

This guide provides comprehensive instructions for deploying the QuackPond backend using Docker.

## 📋 Prerequisites

- Docker Desktop installed and running
- Docker Compose v2.0+
- At least 2GB of available RAM
- Network access for downloading dependencies

## 🏗️ Available Docker Files

### 1. Production Dockerfile (`Dockerfile`)
- **Base Image**: `python:3.11-slim`
- **Features**: Multi-stage build, optimized for production
- **Size**: Smaller final image
- **Use Case**: Production deployments

### 2. Local Development Dockerfile (`Dockerfile.local`)
- **Base Image**: `python:3.9-slim` (uses local image)
- **Features**: Single-stage build, faster development
- **Size**: Larger but faster to build
- **Use Case**: Local development and testing

### 3. Simple Dockerfile (`Dockerfile.simple`)
- **Base Image**: `python:3.11-slim`
- **Features**: Single-stage, minimal configuration
- **Use Case**: Quick testing and simple deployments

## 🚀 Quick Start

### Option 1: Using Build Script (Recommended)
```bash
# Make the script executable
chmod +x build.sh

# Build and start for development
./build.sh dev

# Build and start for production
./build.sh prod
```

### Option 2: Using Docker Compose
```bash
# For local development
docker-compose -f docker-compose.local.yml up -d

# For production
docker-compose up -d
```

### Option 3: Manual Docker Commands
```bash
# Build the image
docker build -f Dockerfile.local -t quackpond-backend:local .

# Run the container
docker run -d \
  --name quackpond-backend \
  -p 8003:8003 \
  -e HOST=0.0.0.0 \
  -e PORT=8003 \
  quackpond-backend:local
```

## 🔧 Configuration

### Environment Variables
- `HOST`: Server host (default: 0.0.0.0)
- `PORT`: Server port (default: 8003)
- `PYTHONUNBUFFERED`: Python output buffering (set to 1)

### Ports
- **8003**: Main API server port
- Health check available at: `http://localhost:8003/health`
- API documentation at: `http://localhost:8003/docs`

## 📊 Health Monitoring

The container includes built-in health checks:
- **Endpoint**: `/health`
- **Interval**: 30 seconds
- **Timeout**: 10 seconds
- **Retries**: 3
- **Start Period**: 40 seconds

Check container health:
```bash
docker ps
# Look for "healthy" status

# Or check health directly
curl http://localhost:8003/health
```

## 🛠️ Management Commands

### View Logs
```bash
# Using docker-compose
docker-compose logs -f

# Using docker
docker logs -f quackpond-backend
```

### Stop Services
```bash
# Using docker-compose
docker-compose down

# Using docker
docker stop quackpond-backend
docker rm quackpond-backend
```

### Restart Services
```bash
# Using docker-compose
docker-compose restart

# Using docker
docker restart quackpond-backend
```

## 🐛 Troubleshooting

### Common Issues

1. **Network Connection Issues**
   - Use `Dockerfile.local` which uses local Python 3.9 image
   - Check Docker Desktop network settings

2. **Port Already in Use**
   ```bash
   # Find process using port 8003
   lsof -i :8003
   
   # Kill the process or use different port
   docker run -p 8004:8003 ...
   ```

3. **Container Won't Start**
   ```bash
   # Check container logs
   docker logs quackpond-backend
   
   # Check container status
   docker ps -a
   ```

4. **Health Check Failing**
   ```bash
   # Test health endpoint manually
   curl http://localhost:8003/health
   
   # Check if server is running inside container
   docker exec quackpond-backend curl localhost:8003/health
   ```

### Debug Mode
Run container in interactive mode for debugging:
```bash
docker run -it --rm \
  -p 8003:8003 \
  quackpond-backend:local \
  /bin/bash
```

## 📁 File Structure
```
backend/
├── Dockerfile              # Production multi-stage build
├── Dockerfile.local        # Local development (Python 3.9)
├── Dockerfile.simple       # Simple single-stage build
├── docker-compose.yml      # Production compose file
├── docker-compose.local.yml # Local development compose file
├── build.sh                # Automated build script
├── .dockerignore           # Docker ignore patterns
└── requirements.txt        # Python dependencies
```

## 🔒 Security Features

- Non-root user (`quackpond`) for container execution
- Minimal base image (slim variant)
- Health checks for monitoring
- Proper file permissions
- Clean build process removing unnecessary files

## 📈 Performance Tips

1. **Use Local Dockerfile for Development**
   - Faster builds using cached local images
   - Single-stage build reduces complexity

2. **Production Optimizations**
   - Multi-stage builds reduce final image size
   - Dependency caching for faster rebuilds
   - Health checks for reliability

3. **Resource Limits**
   ```yaml
   # Add to docker-compose.yml
   deploy:
     resources:
       limits:
         memory: 512M
         cpus: '0.5'
   ```

## 🚀 Next Steps

After successful deployment:
1. Test all API endpoints: `http://localhost:8003/docs`
2. Monitor logs for any issues
3. Set up monitoring and alerting
4. Configure backup strategies
5. Plan scaling if needed

For production deployments, consider:
- Load balancing
- SSL/TLS termination
- Database connection pooling
- Monitoring and logging solutions
- Backup and disaster recovery
