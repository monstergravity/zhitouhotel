from fastapi import APIRouter

from app.api.api_v1.endpoints import water, users, achievements, friends

api_router = APIRouter()

api_router.include_router(water.router, prefix="/water", tags=["water"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(achievements.router, prefix="/achievements", tags=["achievements"])
api_router.include_router(friends.router, prefix="/friends", tags=["friends"])
