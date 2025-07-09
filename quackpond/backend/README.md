# QuackPond Backend API

FastAPI backend for the QuackPond water tracking app.

## Features

- 🚰 Water intake logging and tracking
- 👤 Anonymous user support with optional account binding
- 🏆 Achievement system with streak tracking
- 👥 Friend system with invite links
- 📊 Leaderboards and progress tracking
- 🔄 Real-time progress updates

## Tech Stack

- **FastAPI** - Modern, fast web framework for building APIs
- **MongoDB** - NoSQL database for flexible data storage
- **Motor** - Async MongoDB driver
- **Pydantic** - Data validation using Python type annotations
- **Redis** - Caching and session storage (optional)

## Quick Start

### Prerequisites

- Python 3.8+
- MongoDB running locally or connection string
- Redis (optional, for caching)

### Installation

1. **Clone and navigate to backend directory**
   ```bash
   cd quackpond/backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Initialize database**
   ```bash
   python init_db.py
   ```

6. **Run the server**
   ```bash
   python run.py
   ```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, visit:
- **Interactive API docs**: http://localhost:8000/docs
- **ReDoc documentation**: http://localhost:8000/redoc

## API Endpoints

### Water Tracking
- `POST /api/v1/water/log` - Log water intake
- `GET /api/v1/water/progress/{user_id}` - Get daily progress
- `GET /api/v1/water/history/{user_id}` - Get water intake history

### User Management
- `POST /api/v1/users/register` - Register/bind user
- `POST /api/v1/users/login` - User login
- `GET /api/v1/users/{user_id}` - Get user profile
- `PUT /api/v1/users/{user_id}` - Update user profile

### Achievements
- `GET /api/v1/achievements/{user_id}` - Get user achievements
- `POST /api/v1/achievements/{user_id}/check` - Check for new achievements

### Friends & Social
- `POST /api/v1/friends/invite` - Create invite link
- `POST /api/v1/friends/invite/accept` - Accept invite
- `GET /api/v1/friends/{user_id}` - Get friends list
- `GET /api/v1/friends/leaderboard/{user_id}` - Get friends leaderboard

## Database Schema

### Users Collection
```json
{
  "_id": "ObjectId",
  "uuid": "unique-user-id",
  "email": "user@example.com",
  "nickname": "Quacky",
  "goal": 2000,
  "cup_size": 250,
  "friends": ["friend-uuid-1", "friend-uuid-2"],
  "achievements": [{"name": "7-Day Streak", "unlocked_at": "2025-07-05"}]
}
```

### Drink Logs Collection
```json
{
  "_id": "ObjectId",
  "user_id": "ObjectId",
  "date": "2025-07-05",
  "logs": [
    {"id": "log-id", "amount": 250, "time": "10:30", "timestamp": "2025-07-05T10:30:00"}
  ],
  "total_today": 550
}
```

## Development

### Running Tests
```bash
pytest
```

### Code Formatting
```bash
black app/
isort app/
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URL` | MongoDB connection string | `mongodb://localhost:27017` |
| `DATABASE_NAME` | Database name | `quackpond` |
| `SECRET_KEY` | JWT secret key | Required in production |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |

## Deployment

### Docker
```bash
docker build -t quackpond-backend .
docker run -p 8000:8000 quackpond-backend
```

### Production Considerations
- Set strong `SECRET_KEY`
- Configure proper CORS origins
- Use environment variables for sensitive data
- Set up MongoDB with authentication
- Configure Redis for caching
- Use reverse proxy (nginx) for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request
