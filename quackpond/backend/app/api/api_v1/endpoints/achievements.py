from typing import List
from fastapi import APIRouter, HTTPException, Depends

from app.core.database import get_database
from app.models.achievement import Achievement
from app.services.achievement_service import AchievementService

router = APIRouter()


@router.get("/{user_id}")
async def get_user_achievements(user_id: str, db=Depends(get_database)):
    """Get all achievements for a user"""
    try:
        achievement_service = AchievementService(db)
        achievements = await achievement_service.get_user_achievements(user_id)
        return {"achievements": achievements}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/{user_id}/unlocked")
async def get_unlocked_achievements(user_id: str, db=Depends(get_database)):
    """Get unlocked achievements for a user"""
    try:
        achievement_service = AchievementService(db)
        achievements = await achievement_service.get_unlocked_achievements(user_id)
        return {"unlocked_achievements": achievements}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/{user_id}/available")
async def get_available_achievements(user_id: str, db=Depends(get_database)):
    """Get available (not yet unlocked) achievements for a user"""
    try:
        achievement_service = AchievementService(db)
        achievements = await achievement_service.get_available_achievements(user_id)
        return {"available_achievements": achievements}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/{user_id}/check")
async def check_achievements(user_id: str, db=Depends(get_database)):
    """Check and unlock new achievements for a user"""
    try:
        achievement_service = AchievementService(db)
        new_achievements = await achievement_service.check_and_unlock_achievements(user_id)
        return {
            "success": True,
            "new_achievements": new_achievements,
            "count": len(new_achievements)
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/")
async def get_all_achievements(db=Depends(get_database)):
    """Get all available achievements in the system"""
    try:
        achievement_service = AchievementService(db)
        achievements = await achievement_service.get_all_achievements()
        return {"achievements": achievements}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
