# 🦆 QuackPond Backend Deployment Guide

Complete guide for deploying QuackPond backend using Docker in various environments.

## 📁 Docker Files Overview

The following Docker-related files have been created:

```
backend/
├── Dockerfile                 # Multi-stage production-ready image
├── .dockerignore             # Excludes unnecessary files from build
├── docker-compose.yml        # Development environment
├── docker-compose.prod.yml   # Production environment
├── build.sh                  # Automated build and deploy script
├── .env.example              # Environment variables template
├── DOCKER.md                 # Detailed Docker usage guide
└── DEPLOYMENT.md             # This file
```

## 🏗 Dockerfile Features

### Multi-stage Build
- **Builder stage**: Installs dependencies in virtual environment
- **Production stage**: Minimal runtime image with only necessary files

### Security Features
- Non-root user execution (`quackpond` user)
- Minimal base image (`python:3.11-slim`)
- No unnecessary packages in production

### Performance Optimizations
- Virtual environment isolation
- Optimized layer caching
- Health checks for monitoring
- Resource limits in production

## 🚀 Quick Deployment

### 1. Development Environment

```bash
# Make build script executable
chmod +x build.sh

# Build and run development environment
./build.sh dev
```

### 2. Production Environment

```bash
# Build and run production environment
./build.sh prod
```

### 3. Manual Docker Commands

```bash
# Build image
docker build -t quackpond-backend:latest .

# Run with compose
docker-compose up -d

# Or run directly
docker run -d \
  --name quackpond-backend \
  -p 8003:8003 \
  -e HOST=0.0.0.0 \
  -e PORT=8003 \
  quackpond-backend:latest
```

## 🌐 Environment Configuration

### Development vs Production

| Feature | Development | Production |
|---------|-------------|------------|
| Restart Policy | `unless-stopped` | `always` |
| Resource Limits | None | 512M RAM, 0.5 CPU |
| Log Rotation | No | Yes (10M, 3 files) |
| Health Checks | Basic | Enhanced |

### Environment Variables

```bash
# Server Configuration
HOST=0.0.0.0              # Bind to all interfaces
PORT=8003                 # Server port
ENVIRONMENT=production    # Environment mode

# Python Configuration
PYTHONUNBUFFERED=1        # Real-time output
PYTHONDONTWRITEBYTECODE=1 # No .pyc files
```

## 📊 Monitoring and Health Checks

### Built-in Health Check
- **Endpoint**: `GET /health`
- **Interval**: 30 seconds
- **Timeout**: 10 seconds
- **Retries**: 3

### Health Check Response
```json
{
  "status": "healthy",
  "timestamp": "2025-07-08T12:00:00.000Z"
}
```

### Monitoring Commands
```bash
# Check container health
docker ps

# View logs
docker-compose logs -f

# Container stats
docker stats quackpond-backend
```

## 🔧 Production Deployment

### 1. Server Requirements
- Docker Engine 20.10+
- Docker Compose 2.0+
- 1GB RAM minimum
- 10GB disk space

### 2. Production Setup

```bash
# Clone repository
git clone <repository-url>
cd quackpond/backend

# Copy environment file
cp .env.example .env

# Edit environment variables
nano .env

# Deploy production
./build.sh prod
```

### 3. Reverse Proxy (Nginx)

```nginx
server {
    listen 80;
    server_name api.quackpond.com;

    location / {
        proxy_pass http://localhost:8003;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /health {
        proxy_pass http://localhost:8003/health;
        access_log off;
    }
}
```

### 4. SSL/HTTPS Setup

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d api.quackpond.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

## 🔒 Security Considerations

### Container Security
- Non-root user execution
- Minimal attack surface
- No shell access in production
- Resource limits to prevent DoS

### Network Security
- CORS configuration
- SSL/TLS encryption
- Firewall rules
- Rate limiting (future)

### Data Security
- MongoDB SSL connection
- Environment variable secrets
- Log sanitization
- Health check security

## 📈 Scaling and Performance

### Horizontal Scaling
```yaml
# docker-compose.scale.yml
version: '3.8'
services:
  quackpond-backend:
    # ... existing config
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
      restart_policy:
        condition: on-failure
```

### Load Balancer (Nginx)
```nginx
upstream quackpond_backend {
    server localhost:8003;
    server localhost:8004;
    server localhost:8005;
}

server {
    location / {
        proxy_pass http://quackpond_backend;
    }
}
```

## 🛠 Maintenance

### Updates and Rollbacks
```bash
# Update application
git pull origin main
./build.sh prod

# Rollback if needed
docker-compose down
docker run -d --name quackpond-backend-old <old-image-id>
```

### Backup and Recovery
```bash
# Backup MongoDB (if local)
docker exec mongodb mongodump --out /backup

# Backup application logs
docker-compose logs > backup-$(date +%Y%m%d).log
```

### Log Management
```bash
# View recent logs
docker-compose logs --tail=100 -f

# Clean old logs
docker system prune -f

# Log rotation (automatic in production)
```

## 🔍 Troubleshooting

### Common Issues

1. **Port conflicts**
   ```bash
   # Check port usage
   netstat -tulpn | grep :8003
   
   # Change port in docker-compose.yml
   ```

2. **Memory issues**
   ```bash
   # Check memory usage
   docker stats
   
   # Increase limits in docker-compose.prod.yml
   ```

3. **Database connection**
   ```bash
   # Test health endpoint
   curl http://localhost:8003/health
   
   # Check MongoDB connectivity
   ```

### Debug Mode
```bash
# Run container interactively
docker run -it --rm quackpond-backend:latest bash

# Check application logs
docker-compose logs quackpond-backend

# Execute commands in running container
docker exec -it quackpond-backend bash
```

## 📞 Support

For deployment issues:
1. Check logs: `docker-compose logs -f`
2. Verify health: `curl http://localhost:8003/health`
3. Review configuration files
4. Check Docker daemon status
5. Consult DOCKER.md for detailed usage

## 🎯 Next Steps

After successful deployment:
1. Set up monitoring (Prometheus/Grafana)
2. Configure log aggregation (ELK stack)
3. Implement CI/CD pipeline
4. Set up automated backups
5. Configure alerting system
