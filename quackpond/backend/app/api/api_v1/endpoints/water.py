from datetime import datetime, date
from typing import List
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel

from app.core.database import get_database
from app.models.drink_log import DrinkLog, DrinkEntry
from app.models.user import User
from app.services.water_service import WaterService

router = APIRouter()


class LogWaterRequest(BaseModel):
    user_id: str
    amount: int
    timestamp: datetime = None


class ProgressResponse(BaseModel):
    user_id: str
    date: str
    total_today: int
    goal: int
    progress_percentage: float
    logs: List[DrinkEntry]


@router.post("/log")
async def log_water(request: LogWaterRequest, db=Depends(get_database)):
    """Log a water intake"""
    try:
        water_service = WaterService(db)
        result = await water_service.log_water(
            user_id=request.user_id,
            amount=request.amount,
            timestamp=request.timestamp or datetime.now()
        )
        return {"success": True, "message": "Water logged successfully", "data": result}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/progress/{user_id}")
async def get_progress(user_id: str, target_date: str = None, db=Depends(get_database)):
    """Get today's water intake progress"""
    try:
        water_service = WaterService(db)
        if target_date:
            target_date = datetime.strptime(target_date, "%Y-%m-%d").date()
        else:
            target_date = date.today()
        
        progress = await water_service.get_daily_progress(user_id, target_date)
        return progress
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/history/{user_id}")
async def get_water_history(user_id: str, days: int = 7, db=Depends(get_database)):
    """Get water intake history for the past N days"""
    try:
        water_service = WaterService(db)
        history = await water_service.get_water_history(user_id, days)
        return {"history": history}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.delete("/log/{user_id}/{log_id}")
async def delete_water_log(user_id: str, log_id: str, db=Depends(get_database)):
    """Delete a specific water log entry"""
    try:
        water_service = WaterService(db)
        result = await water_service.delete_water_log(user_id, log_id)
        return {"success": True, "message": "Water log deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
