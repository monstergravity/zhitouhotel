# 🐳 QuackPond Backend Docker Setup

Complete Docker containerization for the QuackPond backend API server.

## 📦 What's Included

### Docker Files
- **`Dockerfile`** - Production multi-stage build (Python 3.11)
- **`Dockerfile.local`** - Local development build (Python 3.9)
- **`Dockerfile.simple`** - Simple single-stage build (Python 3.11)

### Compose Files
- **`docker-compose.yml`** - Production deployment
- **`docker-compose.local.yml`** - Local development

### Scripts & Documentation
- **`build.sh`** - Automated build and deployment script
- **`DOCKER_DEPLOYMENT.md`** - Comprehensive deployment guide
- **`.dockerignore`** - Docker build context exclusions

## 🚀 Quick Start

### Fastest Way (Recommended)
```bash
# Make script executable
chmod +x build.sh

# Build and start
./build.sh dev
```

### Alternative Methods
```bash
# Using local compose file
docker-compose -f docker-compose.local.yml up -d

# Manual build and run
docker build -f Dockerfile.local -t quackpond-backend:local .
docker run -d -p 8003:8003 quackpond-backend:local
```

## 🔍 Verification

After starting the container:

1. **Check container status:**
   ```bash
   docker ps
   ```

2. **Test health endpoint:**
   ```bash
   curl http://localhost:8003/health
   ```

3. **View API documentation:**
   Open `http://localhost:8003/docs` in your browser

4. **Check logs:**
   ```bash
   docker-compose logs -f
   ```

## 🛠️ Key Features

- ✅ **Health Checks** - Built-in monitoring
- ✅ **Security** - Non-root user execution
- ✅ **Optimization** - Multi-stage builds for production
- ✅ **Flexibility** - Multiple Dockerfile options
- ✅ **Documentation** - Comprehensive guides
- ✅ **Automation** - One-command deployment

## 📊 Container Details

- **Base Image**: Python 3.9-slim (local) / 3.11-slim (production)
- **Port**: 8003
- **User**: quackpond (non-root)
- **Health Check**: `/health` endpoint
- **Auto-restart**: Unless stopped

## 🐛 Troubleshooting

### Common Issues & Solutions

1. **Network timeout during build:**
   ```bash
   # Use local Dockerfile
   ./build.sh dev
   # or
   docker build -f Dockerfile.local -t quackpond-backend .
   ```

2. **Port 8003 already in use:**
   ```bash
   # Find what's using the port
   lsof -i :8003
   # Kill the process or use different port
   ```

3. **Container not starting:**
   ```bash
   # Check logs
   docker logs quackpond-backend
   ```

## 📁 File Overview

| File | Purpose | Use Case |
|------|---------|----------|
| `Dockerfile` | Production build | Deployment |
| `Dockerfile.local` | Local development | Development |
| `Dockerfile.simple` | Simple build | Testing |
| `docker-compose.yml` | Production compose | Production |
| `docker-compose.local.yml` | Local compose | Development |
| `build.sh` | Build automation | All environments |

## 🔄 Management Commands

```bash
# Start services
./build.sh dev                    # or
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Rebuild and restart
./build.sh dev
```

## 📖 Full Documentation

For detailed deployment instructions, troubleshooting, and advanced configuration, see:
- **[DOCKER_DEPLOYMENT.md](./DOCKER_DEPLOYMENT.md)** - Complete deployment guide

## 🎯 Next Steps

1. Start the container using the quick start method
2. Test the API endpoints at `http://localhost:8003/docs`
3. Check the health endpoint at `http://localhost:8003/health`
4. Review logs to ensure everything is working correctly
5. For production deployment, see the full deployment guide

## 💡 Tips

- Use `Dockerfile.local` for faster development builds
- The build script automatically handles container lifecycle
- Health checks ensure the container is working properly
- All containers run as non-root user for security

---

**Ready to deploy? Run `./build.sh dev` and you're good to go! 🚀**
