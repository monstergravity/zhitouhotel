#!/usr/bin/env python3
"""
QuackPond后端服务器 - MongoDB版本
连接到MongoDB数据库存储用户数据
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from datetime import datetime, timedelta
from motor.motor_asyncio import AsyncIOMotorClient
from typing import Optional, List
import uuid
import json
import os
import asyncio
import random
import string

app = FastAPI(title="QuackPond MongoDB API")

# 启用CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 使用内存存储进行演示 (避免MongoDB SSL问题)
users_db = {}
water_logs_db = {}
achievements_db = {}
invites_db = {}

# MongoDB连接 (暂时注释)
# MONGODB_URL = "mongodb+srv://quackpond:Pa3579word@quackpond.jhwrtiw.mongodb.net/"
# client = AsyncIOMotorClient(MONGODB_URL)
# db = client.quackpond

# 头像解锁系统
AVATAR_UNLOCK_REQUIREMENTS = {
    '🐣': {'days': 0, 'name': 'Starter Duck'},
    '🐥': {'days': 1, 'name': 'Baby Chick'},
    '🐧': {'days': 3, 'name': 'Hatching'},
    '🦆': {'days': 7, 'name': 'Elegant Swan'},
    '🦢': {'days': 14, 'name': 'Cool Penguin'},
    '🐸': {'days': 21, 'name': 'Frog Prince'},
    '🐢': {'days': 30, 'name': 'Wise Turtle'},
    '🐠': {'days': 45, 'name': 'Tropical Fish'},
    '🐙': {'days': 60, 'name': 'Ocean Octopus'},
    '🦀': {'days': 75, 'name': 'Beach Crab'},
    '🦋': {'days': 90, 'name': 'Beautiful Butterfly'},
    '🐝': {'days': 120, 'name': 'Busy Bee'},
    '🐞': {'days': 150, 'name': 'Lucky Ladybug'},
    '🦗': {'days': 180, 'name': 'Cricket Champion'},
    '🐛': {'days': 365, 'name': 'Ultimate Caterpillar'},
}

# 数据模型
class UserRegister(BaseModel):
    goal: int = 2000
    cup_size: int = 250
    nickname: str = "Quacky"
    email: str = ""
    avatar: str = "🐣"

class UserUpdate(BaseModel):
    nickname: Optional[str] = None
    email: Optional[str] = None
    avatar: Optional[str] = None
    goal: Optional[int] = None
    cup_size: Optional[int] = None

class WaterLog(BaseModel):
    user_id: str
    amount: int

class InviteCreate(BaseModel):
    user_id: str

class InviteAccept(BaseModel):
    invite_code: str
    user_id: str

# 辅助函数
def generate_invite_code():
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))

def get_user_streak(user_id: str):
    """计算用户连续打卡天数"""
    today = datetime.now().date()
    streak = 0
    check_date = today

    while True:
        date_str = check_date.strftime("%Y-%m-%d")
        if user_id in water_logs_db and date_str in water_logs_db[user_id]:
            log = water_logs_db[user_id][date_str]
            if log.get("total_today", 0) >= 1000:  # 至少1000ml才算完成
                streak += 1
                check_date -= timedelta(days=1)
            else:
                break
        else:
            break

    return streak

def get_unlocked_avatars(user_id: str):
    """获取用户已解锁的头像"""
    streak = get_user_streak(user_id)
    unlocked = []

    for avatar, requirement in AVATAR_UNLOCK_REQUIREMENTS.items():
        if streak >= requirement['days']:
            unlocked.append({
                'emoji': avatar,
                'name': requirement['name'],
                'unlocked': True
            })
        else:
            unlocked.append({
                'emoji': '🔒',
                'name': f"Unlock in {requirement['days'] - streak} days",
                'unlocked': False,
                'required_days': requirement['days']
            })

    return unlocked

@app.get("/")
async def root():
    return {"message": "QuackPond Simple API", "status": "running"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.post("/api/v1/users/register")
async def register_user(user_data: UserRegister):
    user_id = str(uuid.uuid4())
    user = {
        "_id": user_id,
        "id": user_id,
        "uuid": user_id,
        "nickname": user_data.nickname,
        "email": user_data.email,
        "avatar": user_data.avatar,
        "goal": user_data.goal,
        "cup_size": user_data.cup_size,
        "created_at": datetime.now(),
        "invite_code": generate_invite_code(),
        "invited_by": None,
        "friends": [],
        "total_invites": 0
    }

    try:
        await users_collection.insert_one(user)
        print(f"Created user: {user_id}")

        # 返回时转换datetime为字符串
        user_response = user.copy()
        user_response["created_at"] = user["created_at"].isoformat()
        return {"success": True, "user": user_response}
    except Exception as e:
        print(f"Error creating user: {e}")
        raise HTTPException(status_code=500, detail="Failed to create user")

@app.post("/api/v1/water/log")
async def log_water(log_data: WaterLog):
    user_id = log_data.user_id
    amount = log_data.amount
    now = datetime.now()
    date_str = now.strftime("%Y-%m-%d")
    time_str = now.strftime("%H:%M")

    try:
        # 查找今日记录
        existing_log = await water_logs_collection.find_one({
            "user_id": user_id,
            "date": date_str
        })

        log_entry = {
            "id": str(uuid.uuid4()),
            "amount": amount,
            "time": time_str,
            "timestamp": now
        }

        if existing_log:
            # 更新现有记录
            await water_logs_collection.update_one(
                {"user_id": user_id, "date": date_str},
                {
                    "$push": {"logs": log_entry},
                    "$inc": {"total_today": amount}
                }
            )
            total_today = existing_log["total_today"] + amount
        else:
            # 创建新记录
            new_log = {
                "user_id": user_id,
                "date": date_str,
                "logs": [log_entry],
                "total_today": amount,
                "created_at": now
            }
            await water_logs_collection.insert_one(new_log)
            total_today = amount

        print(f"Logged {amount}ml for user {user_id}")

        return {
            "success": True,
            "data": {
                "amount": amount,
                "time": time_str,
                "date": date_str,
                "total_today": total_today
            }
        }
    except Exception as e:
        print(f"Error logging water: {e}")
        raise HTTPException(status_code=500, detail="Failed to log water")

@app.get("/api/v1/water/progress/{user_id}")
async def get_progress(user_id: str):
    date_str = datetime.now().strftime("%Y-%m-%d")

    try:
        # 获取用户信息
        user = await users_collection.find_one({"_id": user_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        goal = user.get("goal", 2000)

        # 获取今日记录
        today_log = await water_logs_collection.find_one({
            "user_id": user_id,
            "date": date_str
        })

        if today_log:
            total_today = today_log["total_today"]
            logs = today_log["logs"]
            # 转换时间戳为字符串
            for log in logs:
                if isinstance(log.get("timestamp"), datetime):
                    log["timestamp"] = log["timestamp"].isoformat()
        else:
            total_today = 0
            logs = []

        progress_percentage = min((total_today / goal) * 100, 100) if goal > 0 else 0

        return {
            "user_id": user_id,
            "date": date_str,
            "total_today": total_today,
            "goal": goal,
            "progress_percentage": round(progress_percentage, 1),
            "logs": logs
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error getting progress: {e}")
        raise HTTPException(status_code=500, detail="Failed to get progress")

@app.get("/api/v1/water/history/{user_id}")
async def get_history(user_id: str, days: int = 7):
    try:
        history = []
        today = datetime.now().date()

        for i in range(days):
            check_date = today - timedelta(days=i)
            date_str = check_date.strftime("%Y-%m-%d")

            log = await water_logs_collection.find_one({
                "user_id": user_id,
                "date": date_str
            })

            if log:
                # 转换时间戳
                logs = log["logs"]
                for entry in logs:
                    if isinstance(entry.get("timestamp"), datetime):
                        entry["timestamp"] = entry["timestamp"].isoformat()

                history.append({
                    "date": date_str,
                    "total": log["total_today"],
                    "logs": logs
                })
            else:
                history.append({
                    "date": date_str,
                    "total": 0,
                    "logs": []
                })

        return {"history": history}
    except Exception as e:
        print(f"Error getting history: {e}")
        raise HTTPException(status_code=500, detail="Failed to get history")

@app.put("/api/v1/users/{user_id}")
async def update_user(user_id: str, update_data: UserUpdate):
    try:
        user = await users_collection.find_one({"_id": user_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # 构建更新数据
        update_fields = {}
        if update_data.nickname is not None:
            update_fields["nickname"] = update_data.nickname
        if update_data.email is not None:
            update_fields["email"] = update_data.email
        if update_data.avatar is not None:
            # 检查头像是否已解锁
            unlocked_avatars = await get_unlocked_avatars(user_id)
            unlocked_emojis = [a['emoji'] for a in unlocked_avatars if a['unlocked']]
            if update_data.avatar not in unlocked_emojis:
                raise HTTPException(status_code=400, detail="Avatar not unlocked")
            update_fields["avatar"] = update_data.avatar
        if update_data.goal is not None:
            update_fields["goal"] = update_data.goal
        if update_data.cup_size is not None:
            update_fields["cup_size"] = update_data.cup_size

        if update_fields:
            await users_collection.update_one(
                {"_id": user_id},
                {"$set": update_fields}
            )

        # 获取更新后的用户
        updated_user = await users_collection.find_one({"_id": user_id})
        if updated_user and "created_at" in updated_user:
            updated_user["created_at"] = updated_user["created_at"].isoformat()

        print(f"Updated user {user_id}: {update_fields}")
        return {"success": True, "user": updated_user}
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error updating user: {e}")
        raise HTTPException(status_code=500, detail="Failed to update user")

# 新的API端点

@app.get("/api/v1/users/{user_id}/avatars")
async def get_user_avatars(user_id: str):
    """获取用户的头像解锁状态"""
    try:
        unlocked_avatars = await get_unlocked_avatars(user_id)
        streak = await get_user_streak(user_id)

        return {
            "success": True,
            "avatars": unlocked_avatars,
            "current_streak": streak
        }
    except Exception as e:
        print(f"Error getting avatars: {e}")
        raise HTTPException(status_code=500, detail="Failed to get avatars")

@app.post("/api/v1/invites/create")
async def create_invite(invite_data: InviteCreate):
    """创建邀请码"""
    try:
        user = await users_collection.find_one({"_id": invite_data.user_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        invite_code = user.get("invite_code")
        if not invite_code:
            invite_code = generate_invite_code()
            await users_collection.update_one(
                {"_id": invite_data.user_id},
                {"$set": {"invite_code": invite_code}}
            )

        return {
            "success": True,
            "invite_code": invite_code,
            "message": "Share this code with your friends!"
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error creating invite: {e}")
        raise HTTPException(status_code=500, detail="Failed to create invite")

@app.post("/api/v1/invites/accept")
async def accept_invite(invite_data: InviteAccept):
    """接受邀请码"""
    try:
        # 查找邀请者
        inviter = await users_collection.find_one({"invite_code": invite_data.invite_code})
        if not inviter:
            raise HTTPException(status_code=404, detail="Invalid invite code")

        # 查找被邀请者
        invitee = await users_collection.find_one({"_id": invite_data.user_id})
        if not invitee:
            raise HTTPException(status_code=404, detail="User not found")

        # 检查是否已经是朋友
        if inviter["_id"] in invitee.get("friends", []):
            raise HTTPException(status_code=400, detail="Already friends")

        # 更新双方的朋友列表
        await users_collection.update_one(
            {"_id": inviter["_id"]},
            {
                "$addToSet": {"friends": invite_data.user_id},
                "$inc": {"total_invites": 1}
            }
        )

        await users_collection.update_one(
            {"_id": invite_data.user_id},
            {
                "$addToSet": {"friends": inviter["_id"]},
                "$set": {"invited_by": inviter["_id"]}
            }
        )

        return {
            "success": True,
            "message": f"You are now friends with {inviter['nickname']}!",
            "friend": {
                "id": inviter["_id"],
                "nickname": inviter["nickname"],
                "avatar": inviter["avatar"]
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error accepting invite: {e}")
        raise HTTPException(status_code=500, detail="Failed to accept invite")

@app.get("/api/v1/users/{user_id}/friends")
async def get_friends(user_id: str):
    """获取用户的朋友列表"""
    try:
        user = await users_collection.find_one({"_id": user_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        friend_ids = user.get("friends", [])
        friends = []

        if friend_ids:
            friends_cursor = users_collection.find({"_id": {"$in": friend_ids}})
            async for friend in friends_cursor:
                # 获取朋友的今日进度
                today_str = datetime.now().strftime("%Y-%m-%d")
                today_log = await water_logs_collection.find_one({
                    "user_id": friend["_id"],
                    "date": today_str
                })

                friends.append({
                    "id": friend["_id"],
                    "nickname": friend["nickname"],
                    "avatar": friend["avatar"],
                    "goal": friend.get("goal", 2000),
                    "today_progress": today_log["total_today"] if today_log else 0,
                    "streak": await get_user_streak(friend["_id"])
                })

        return {
            "success": True,
            "friends": friends,
            "total_friends": len(friends)
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error getting friends: {e}")
        raise HTTPException(status_code=500, detail="Failed to get friends")

@app.post("/api/v1/achievements/{user_id}/check")
async def check_achievements(user_id: str):
    """检查新成就"""
    try:
        achievements = []
        streak = await get_user_streak(user_id)

        # 基于连续天数的成就
        if streak >= 1:
            achievements.append({
                "name": "First Drop",
                "description": "Complete your first day",
                "icon": "💧",
                "points": 10
            })

        if streak >= 7:
            achievements.append({
                "name": "Week Warrior",
                "description": "7 days streak",
                "icon": "🏆",
                "points": 50
            })

        if streak >= 30:
            achievements.append({
                "name": "Monthly Master",
                "description": "30 days streak",
                "icon": "👑",
                "points": 200
            })

        return {
            "success": True,
            "new_achievements": achievements,
            "count": len(achievements),
            "current_streak": streak
        }
    except Exception as e:
        print(f"Error checking achievements: {e}")
        raise HTTPException(status_code=500, detail="Failed to check achievements")

if __name__ == "__main__":
    import uvicorn
    print("Starting QuackPond MongoDB Server...")
    print("API Documentation: http://localhost:8003/docs")
    uvicorn.run(app, host="127.0.0.1", port=8003, log_level="info")
