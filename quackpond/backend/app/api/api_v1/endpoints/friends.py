from typing import List
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel

from app.core.database import get_database
from app.services.friend_service import FriendService

router = APIRouter()


class InviteRequest(BaseModel):
    user_id: str
    message: str = "Join me on QuackPond!"


class AcceptInviteRequest(BaseModel):
    invite_code: str
    user_id: str


@router.post("/invite")
async def create_invite(request: InviteRequest, db=Depends(get_database)):
    """Generate an invite link for friends"""
    try:
        friend_service = FriendService(db)
        invite = await friend_service.create_invite(request.user_id, request.message)
        return {
            "success": True,
            "invite_code": invite["code"],
            "invite_link": f"https://quackpond.app/invite/{invite['code']}",
            "expires_at": invite["expires_at"]
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/invite/accept")
async def accept_invite(request: AcceptInviteRequest, db=Depends(get_database)):
    """Accept a friend invite"""
    try:
        friend_service = FriendService(db)
        result = await friend_service.accept_invite(request.invite_code, request.user_id)
        return {"success": True, "message": "Friend added successfully", "friend": result}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/{user_id}")
async def get_friends(user_id: str, db=Depends(get_database)):
    """Get user's friends list"""
    try:
        friend_service = FriendService(db)
        friends = await friend_service.get_friends(user_id)
        return {"friends": friends}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.delete("/{user_id}/{friend_id}")
async def remove_friend(user_id: str, friend_id: str, db=Depends(get_database)):
    """Remove a friend"""
    try:
        friend_service = FriendService(db)
        await friend_service.remove_friend(user_id, friend_id)
        return {"success": True, "message": "Friend removed successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/leaderboard/{user_id}")
async def get_leaderboard(user_id: str, period: str = "week", db=Depends(get_database)):
    """Get leaderboard for user's friends"""
    try:
        friend_service = FriendService(db)
        leaderboard = await friend_service.get_friends_leaderboard(user_id, period)
        return {"leaderboard": leaderboard, "period": period}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
