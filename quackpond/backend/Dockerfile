# QuackPond Backend Dockerfile - Updated with Latest Features
# Multi-stage build for optimized production image
# Includes: User ID persistence, Challenge sharing codes, Avatar unlocking, Water reminders

# Build stage
FROM python:3.11-slim AS builder

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

# Install system dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    curl \
    git \
    && rm -rf /var/lib/apt/lists/*

# Create and activate virtual environment
RUN python -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --upgrade pip && \
    pip install -r requirements.txt

# Production stage
FROM python:3.11-slim AS production

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PATH="/opt/venv/bin:$PATH"

# Install runtime dependencies
RUN apt-get update && apt-get install -y \
    curl \
    && rm -rf /var/lib/apt/lists/* \
    && apt-get clean

# Copy virtual environment from builder stage
COPY --from=builder /opt/venv /opt/venv

# Create non-root user for security
RUN groupadd -r quackpond && useradd -r -g quackpond quackpond

# Create app directory
WORKDIR /app

# Copy application code
COPY . .

# Remove unnecessary files and clean up
RUN rm -rf venv/ __pycache__/ .pytest_cache/ *.pyc \
    docker-images/ *.tar \
    && find . -type f -name "*.pyc" -delete \
    && find . -type d -name "__pycache__" -delete

# Create necessary directories
RUN mkdir -p /app/logs /app/data

# Change ownership to non-root user
RUN chown -R quackpond:quackpond /app

# Switch to non-root user
USER quackpond

# Expose port
EXPOSE 8003

# Health check
HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8003/health || exit 1

# Set environment variables for the application
ENV QUACKPOND_ENV=production \
    MONGODB_URL=mongodb+srv://quackpond:Pa3579word@quackpond.jhwrtiw.mongodb.net/ \
    HOST=0.0.0.0 \
    PORT=8003

# Default command - use the MongoDB server with all latest features
CMD ["python", "mongodb_server.py"]
