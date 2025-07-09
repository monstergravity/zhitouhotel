# 🦆 QuackPond Backend Docker Guide

This guide explains how to build and run the QuackPond backend using Docker.

## 📋 Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)
- Git (to clone the repository)

## 🚀 Quick Start

### Option 1: Using the Build Script (Recommended)

```bash
# For development
./build.sh dev

# For production
./build.sh prod
```

### Option 2: Manual Docker Commands

```bash
# Build the image
docker build -t quackpond-backend:latest .

# Run with docker-compose (development)
docker-compose up -d

# Run with docker-compose (production)
docker-compose -f docker-compose.prod.yml up -d
```

### Option 3: Direct Docker Run

```bash
# Build the image
docker build -t quackpond-backend:latest .

# Run the container
docker run -d \
  --name quackpond-backend \
  -p 8003:8003 \
  -e HOST=0.0.0.0 \
  -e PORT=8003 \
  quackpond-backend:latest
```

## 🔧 Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `HOST` | `0.0.0.0` | Server host address |
| `PORT` | `8003` | Server port |
| `PYTHONUNBUFFERED` | `1` | Python output buffering |
| `ENVIRONMENT` | `development` | Environment mode |

### Port Configuration

- **Default Port**: 8003
- **Health Check**: `/health`
- **API Documentation**: `/docs`

## 📊 Monitoring

### Health Check

The container includes a built-in health check:

```bash
# Check container health
docker ps

# Manual health check
curl http://localhost:8003/health
```

### Logs

```bash
# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f quackpond-backend

# View last 100 lines
docker-compose logs --tail=100 quackpond-backend
```

## 🛠 Management Commands

### Start/Stop Services

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# Restart services
docker-compose restart

# Stop and remove everything
docker-compose down -v --remove-orphans
```

### Container Management

```bash
# List running containers
docker ps

# Execute commands in container
docker exec -it quackpond-backend bash

# View container stats
docker stats quackpond-backend
```

## 🔍 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Check what's using port 8003
   lsof -i :8003
   
   # Kill the process or change port in docker-compose.yml
   ```

2. **Container won't start**
   ```bash
   # Check logs
   docker-compose logs quackpond-backend
   
   # Check container status
   docker ps -a
   ```

3. **Database connection issues**
   ```bash
   # Check health endpoint
   curl http://localhost:8003/health
   
   # Verify MongoDB connection string
   ```

### Debug Mode

```bash
# Run container interactively
docker run -it --rm \
  -p 8003:8003 \
  -e HOST=0.0.0.0 \
  quackpond-backend:latest bash

# Then manually start the server
python mongodb_server.py
```

## 🏗 Build Details

### Multi-stage Build

The Dockerfile uses a multi-stage build for optimization:

1. **Builder stage**: Installs dependencies in virtual environment
2. **Production stage**: Copies only necessary files and virtual environment

### Security Features

- Non-root user execution
- Minimal base image (python:3.11-slim)
- No unnecessary packages in production image
- Health checks for monitoring

### Performance Optimizations

- Virtual environment for dependency isolation
- .dockerignore to exclude unnecessary files
- Resource limits in production compose file
- Log rotation configuration

## 🌐 Accessing the Application

Once running, you can access:

- **API Documentation**: http://localhost:8003/docs
- **Health Check**: http://localhost:8003/health
- **API Endpoints**: http://localhost:8003/api/v1/...

## 📝 Development

### Local Development with Docker

```bash
# Build and run in development mode
./build.sh dev

# Make changes to code
# Rebuild and restart
docker-compose down
./build.sh dev
```

### Production Deployment

```bash
# Build and run in production mode
./build.sh prod

# The production setup includes:
# - Resource limits
# - Log rotation
# - Restart policies
# - Health monitoring
```

## 🔒 Security Considerations

- The container runs as a non-root user
- MongoDB connection uses SSL/TLS
- CORS is configured for web access
- Health checks don't expose sensitive information

## 📞 Support

If you encounter issues:

1. Check the logs: `docker-compose logs -f`
2. Verify health status: `curl http://localhost:8003/health`
3. Check container status: `docker ps`
4. Review this documentation

For more help, check the main project README or create an issue.
