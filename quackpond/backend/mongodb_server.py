#!/usr/bin/env python3
"""
QuackPond MongoDB后端服务器
连接真实MongoDB数据库
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime, timedelta
from typing import Optional, List
import uuid
import json
import random
import string
from motor.motor_asyncio import AsyncIOMotorClient

app = FastAPI(title="QuackPond MongoDB API")

# 健康检查端点
@app.get("/health")
async def health_check():
    """健康检查端点"""
    try:
        # 测试数据库连接
        await db.command("ping")
        return {"status": "healthy", "timestamp": datetime.now().isoformat()}
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"Database connection failed: {str(e)}")

# 启用CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB连接
MONGODB_URL = "mongodb+srv://quackpond:Pa3579word@quackpond.jhwrtiw.mongodb.net/?retryWrites=true&w=majority&ssl=true&ssl_cert_reqs=CERT_NONE"
client = AsyncIOMotorClient(MONGODB_URL, tlsAllowInvalidCertificates=True)
db = client.quackpond

# 集合
users_collection = db.users
water_logs_collection = db.water_logs
achievements_collection = db.achievements
friends_collection = db.friends
badges_collection = db.badges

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

# 成就徽章系统
ACHIEVEMENT_BADGES = {
    'first_goal': {
        'name': 'First Goal Reached',
        'description': 'Completed your first daily goal',
        'icon': '🎯',
        'color': '#4CAF50'
    },
    'week_streak': {
        'name': '7-Day Streak',
        'description': 'Maintained hydration for 7 consecutive days',
        'icon': '🔥',
        'color': '#FF5722'
    },
    'analytics_explorer': {
        'name': 'Analytics Explorer',
        'description': 'Viewed your drinking pattern analysis',
        'icon': '📊',
        'color': '#2196F3'
    },
    'team_player': {
        'name': 'Team Player',
        'description': 'Added your first friend',
        'icon': '🤝',
        'color': '#9C27B0'
    },
    'challenge_champion': {
        'name': 'Challenge Champion',
        'description': 'Completed a 30-day challenge',
        'icon': '👑',
        'color': '#FFD700'
    }
}

# 数据模型
class UserRegister(BaseModel):
    goal: int = 2000
    cup_size: int = 250
    nickname: str = "Quacky"
    email: str = ""
    avatar: str = "🦆"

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

async def get_user_streak(user_id: str):
    """计算用户连续打卡天数"""
    today = datetime.now().date()
    streak = 0
    check_date = today
    
    while True:
        date_str = check_date.strftime("%Y-%m-%d")
        log = await water_logs_collection.find_one({
            "user_id": user_id,
            "date": date_str,
            "total_today": {"$gte": 1000}  # 至少1000ml才算完成
        })
        
        if log:
            streak += 1
            check_date -= timedelta(days=1)
        else:
            break
    
    return streak

async def get_unlocked_avatars(user_id: str):
    """获取用户已解锁的头像"""
    streak = await get_user_streak(user_id)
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

async def check_and_award_badges(user_id: str):
    """检查并颁发新徽章"""
    user = await users_collection.find_one({"_id": user_id})
    if not user:
        return []
    
    new_badges = []
    existing_badges = await badges_collection.find({"user_id": user_id}).to_list(None)
    existing_badge_types = [badge['badge_type'] for badge in existing_badges]
    
    # 检查第一次达成目标
    if 'first_goal' not in existing_badge_types:
        today_log = await water_logs_collection.find_one({
            "user_id": user_id,
            "date": datetime.now().strftime("%Y-%m-%d"),
            "total_today": {"$gte": user.get('goal', 2000)}
        })
        if today_log:
            badge = {
                "user_id": user_id,
                "badge_type": "first_goal",
                "earned_at": datetime.now(),
                **ACHIEVEMENT_BADGES['first_goal']
            }
            await badges_collection.insert_one(badge)
            new_badges.append(badge)
    
    # 检查7天连续
    if 'week_streak' not in existing_badge_types:
        streak = await get_user_streak(user_id)
        if streak >= 7:
            badge = {
                "user_id": user_id,
                "badge_type": "week_streak",
                "earned_at": datetime.now(),
                **ACHIEVEMENT_BADGES['week_streak']
            }
            await badges_collection.insert_one(badge)
            new_badges.append(badge)
    
    # 检查团队合作者
    if 'team_player' not in existing_badge_types:
        friend_count = await friends_collection.count_documents({"user_id": user_id})
        if friend_count > 0:
            badge = {
                "user_id": user_id,
                "badge_type": "team_player",
                "earned_at": datetime.now(),
                **ACHIEVEMENT_BADGES['team_player']
            }
            await badges_collection.insert_one(badge)
            new_badges.append(badge)
    
    return new_badges

# API端点
@app.get("/")
async def root():
    return {"message": "QuackPond MongoDB API", "status": "running"}

@app.get("/health")
async def health():
    try:
        # 测试数据库连接
        await db.command("ping")
        return {"status": "healthy", "database": "connected"}
    except Exception as e:
        return {"status": "unhealthy", "database": "disconnected", "error": str(e)}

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
        "total_invites": 0,
        "last_active": datetime.now()
    }
    
    await users_collection.insert_one(user)
    print(f"Created user: {user_id}")
    return {"success": True, "user": user}

@app.post("/api/v1/water/log")
async def log_water(log_data: WaterLog):
    user_id = log_data.user_id
    amount = log_data.amount
    now = datetime.now()
    date_str = now.strftime("%Y-%m-%d")
    time_str = now.strftime("%H:%M")
    
    # 查找今日记录
    today_log = await water_logs_collection.find_one({
        "user_id": user_id,
        "date": date_str
    })
    
    log_entry = {
        "id": str(uuid.uuid4()),
        "amount": amount,
        "time": time_str,
        "timestamp": now
    }
    
    if today_log:
        # 更新现有记录
        await water_logs_collection.update_one(
            {"_id": today_log["_id"]},
            {
                "$push": {"logs": log_entry},
                "$inc": {"total_today": amount},
                "$set": {"updated_at": now}
            }
        )
        total_today = today_log["total_today"] + amount
    else:
        # 创建新记录
        new_log = {
            "user_id": user_id,
            "date": date_str,
            "logs": [log_entry],
            "total_today": amount,
            "created_at": now,
            "updated_at": now
        }
        await water_logs_collection.insert_one(new_log)
        total_today = amount
    
    # 检查并颁发徽章
    new_badges = await check_and_award_badges(user_id)
    
    print(f"Logged {amount}ml for user {user_id}")
    
    return {
        "success": True,
        "data": {
            "amount": amount,
            "time": time_str,
            "date": date_str,
            "total_today": total_today
        },
        "new_badges": new_badges
    }

@app.get("/api/v1/water/progress/{user_id}")
async def get_progress(user_id: str):
    date_str = datetime.now().strftime("%Y-%m-%d")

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

@app.get("/api/v1/water/history/{user_id}")
async def get_history(user_id: str, days: int = 7):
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
            history.append({
                "date": date_str,
                "total": log["total_today"],
                "logs": log["logs"]
            })
        else:
            history.append({
                "date": date_str,
                "total": 0,
                "logs": []
            })

    return {"history": history}

@app.get("/api/v1/water/analysis/{user_id}")
async def get_intake_analysis(user_id: str):
    """分析用户的喝水习惯"""
    # 获取最近30天的数据
    end_date = datetime.now().date()
    start_date = end_date - timedelta(days=30)

    logs = await water_logs_collection.find({
        "user_id": user_id,
        "date": {
            "$gte": start_date.strftime("%Y-%m-%d"),
            "$lte": end_date.strftime("%Y-%m-%d")
        }
    }).to_list(None)

    # 分析喝水时间模式
    hourly_pattern = [0] * 24
    daily_totals = []
    total_logs = 0

    for log in logs:
        daily_totals.append(log["total_today"])
        for entry in log.get("logs", []):
            hour = int(entry["time"].split(":")[0])
            hourly_pattern[hour] += entry["amount"]
            total_logs += 1

    # 计算统计数据
    avg_daily = sum(daily_totals) / len(daily_totals) if daily_totals else 0
    peak_hour = hourly_pattern.index(max(hourly_pattern)) if any(hourly_pattern) else 12

    # 找出最活跃的时间段
    morning = sum(hourly_pattern[6:12])  # 6-12点
    afternoon = sum(hourly_pattern[12:18])  # 12-18点
    evening = sum(hourly_pattern[18:24])  # 18-24点

    most_active_period = "morning"
    if afternoon > morning and afternoon > evening:
        most_active_period = "afternoon"
    elif evening > morning and evening > afternoon:
        most_active_period = "evening"

    return {
        "success": True,
        "analysis": {
            "total_days": len(daily_totals),
            "average_daily": round(avg_daily, 0),
            "peak_hour": peak_hour,
            "most_active_period": most_active_period,
            "hourly_pattern": hourly_pattern,
            "daily_totals": daily_totals,
            "total_logs": total_logs
        }
    }

@app.put("/api/v1/users/{user_id}")
async def update_user(user_id: str, update_data: UserUpdate):
    user = await users_collection.find_one({"_id": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    update_fields = {}

    # 更新用户信息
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

    update_fields["updated_at"] = datetime.now()

    await users_collection.update_one(
        {"_id": user_id},
        {"$set": update_fields}
    )

    updated_user = await users_collection.find_one({"_id": user_id})
    print(f"Updated user {user_id}")
    return {"success": True, "user": updated_user}

# 社交功能API
@app.get("/api/v1/users/{user_id}/avatars")
async def get_user_avatars(user_id: str):
    """获取用户的头像解锁状态"""
    unlocked_avatars = await get_unlocked_avatars(user_id)
    streak = await get_user_streak(user_id)

    return {
        "success": True,
        "avatars": unlocked_avatars,
        "current_streak": streak
    }

@app.post("/api/v1/invites/create")
async def create_invite(invite_data: InviteCreate):
    """创建邀请码"""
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

@app.post("/api/v1/invites/accept")
async def accept_invite(invite_data: InviteAccept):
    """接受邀请码"""
    # 查找邀请者
    inviter = await users_collection.find_one({"invite_code": invite_data.invite_code})
    if not inviter:
        raise HTTPException(status_code=404, detail="Invalid invite code")

    # 查找被邀请者
    invitee = await users_collection.find_one({"_id": invite_data.user_id})
    if not invitee:
        raise HTTPException(status_code=404, detail="User not found")

    # 检查是否已经是朋友
    existing_friendship = await friends_collection.find_one({
        "user_id": invite_data.user_id,
        "friend_id": inviter["_id"]
    })
    if existing_friendship:
        raise HTTPException(status_code=400, detail="Already friends")

    # 创建双向朋友关系
    friendship1 = {
        "user_id": invite_data.user_id,
        "friend_id": inviter["_id"],
        "created_at": datetime.now()
    }
    friendship2 = {
        "user_id": inviter["_id"],
        "friend_id": invite_data.user_id,
        "created_at": datetime.now()
    }

    await friends_collection.insert_many([friendship1, friendship2])

    # 更新邀请统计
    await users_collection.update_one(
        {"_id": inviter["_id"]},
        {"$inc": {"total_invites": 1}}
    )

    # 检查团队合作者徽章
    await check_and_award_badges(invite_data.user_id)
    await check_and_award_badges(inviter["_id"])

    return {
        "success": True,
        "message": f"You are now friends with {inviter['nickname']}!",
        "friend": {
            "id": inviter["_id"],
            "nickname": inviter["nickname"],
            "avatar": inviter["avatar"]
        }
    }

@app.get("/api/v1/users/{user_id}/friends")
async def get_friends(user_id: str):
    """获取用户的朋友列表"""
    user = await users_collection.find_one({"_id": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 获取朋友关系
    friendships = await friends_collection.find({"user_id": user_id}).to_list(None)
    friends = []

    for friendship in friendships:
        friend = await users_collection.find_one({"_id": friendship["friend_id"]})
        if friend:
            # 获取朋友的今日进度
            today_str = datetime.now().strftime("%Y-%m-%d")
            today_log = await water_logs_collection.find_one({
                "user_id": friendship["friend_id"],
                "date": today_str
            })
            today_progress = today_log["total_today"] if today_log else 0

            friends.append({
                "id": friend["_id"],
                "nickname": friend["nickname"],
                "avatar": friend["avatar"],
                "goal": friend.get("goal", 2000),
                "today_progress": today_progress,
                "streak": await get_user_streak(friendship["friend_id"])
            })

    return {
        "success": True,
        "friends": friends,
        "total_friends": len(friends)
    }

# 徽章系统API
@app.get("/api/v1/users/{user_id}/badges")
async def get_user_badges(user_id: str):
    """获取用户的徽章"""
    badges = await badges_collection.find({"user_id": user_id}).to_list(None)
    # 转换ObjectId为字符串
    for badge in badges:
        badge["_id"] = str(badge["_id"])
    return {
        "success": True,
        "badges": badges,
        "total_badges": len(badges)
    }

@app.post("/api/v1/achievements/{user_id}/check")
async def check_achievements(user_id: str):
    """检查新成就和徽章"""
    new_badges = await check_and_award_badges(user_id)
    streak = await get_user_streak(user_id)

    # 检查分析探索者徽章
    existing_badges = await badges_collection.find({"user_id": user_id}).to_list(None)
    # 转换ObjectId为字符串
    for badge in existing_badges:
        badge["_id"] = str(badge["_id"])
    existing_badge_types = [badge['badge_type'] for badge in existing_badges]

    if 'analytics_explorer' not in existing_badge_types:
        # 这个徽章在用户查看分析页面时颁发
        pass

    return {
        "success": True,
        "new_achievements": new_badges,
        "count": len(new_badges),
        "current_streak": streak
    }

@app.post("/api/v1/users/{user_id}/badges/analytics_explorer")
async def award_analytics_badge(user_id: str):
    """颁发分析探索者徽章"""
    existing_badge = await badges_collection.find_one({
        "user_id": user_id,
        "badge_type": "analytics_explorer"
    })

    if not existing_badge:
        badge = {
            "user_id": user_id,
            "badge_type": "analytics_explorer",
            "earned_at": datetime.now(),
            **ACHIEVEMENT_BADGES['analytics_explorer']
        }
        result = await badges_collection.insert_one(badge)
        badge["_id"] = str(result.inserted_id)
        return {"success": True, "new_badge": badge}

    return {"success": False, "message": "Badge already earned"}

# ========== 挑战相关API ==========

@app.get("/api/v1/challenges/active")
async def get_active_challenges():
    """获取活跃的挑战"""
    try:
        current_time = datetime.now()

        # 查询活跃的挑战
        challenges_cursor = db.challenges.find({
            "is_active": True,
            "end_date": {"$gt": current_time}
        })

        challenges = []
        async for challenge in challenges_cursor:
            challenge["_id"] = str(challenge["_id"])

            # 获取参与者列表
            participants_cursor = db.challenge_participants.find({"challenge_id": challenge["_id"]})
            participants = []
            async for participant in participants_cursor:
                participants.append(participant["user_id"])

            challenge["participants"] = participants

            # 计算排行榜
            leaderboard = {}
            for participant_id in participants:
                # 计算该参与者在挑战期间的总饮水量
                total_amount = 0
                start_date = challenge["start_date"]
                end_date = challenge["end_date"]

                # 查询用户在挑战期间的饮水记录
                # 将日期转换为字符串格式进行查询
                start_date_str = start_date.strftime("%Y-%m-%d")
                end_date_str = end_date.strftime("%Y-%m-%d")

                logs_cursor = db.water_logs.find({
                    "user_id": participant_id,
                    "date": {
                        "$gte": start_date_str,
                        "$lte": end_date_str
                    }
                })

                async for log in logs_cursor:
                    total_amount += log.get("total_today", 0)

                leaderboard[participant_id] = total_amount

            challenge["leaderboard"] = leaderboard
            challenges.append(challenge)

        return {
            "success": True,
            "challenges": challenges
        }
    except Exception as e:
        print(f"Error getting active challenges: {e}")
        return {
            "success": False,
            "challenges": []
        }

@app.get("/api/v1/users/{user_id}/challenges")
async def get_user_challenges(user_id: str):
    """获取用户参与的挑战"""
    try:
        print(f"Getting challenges for user: {user_id}")
        # 查询用户参与的挑战
        participants_cursor = db.challenge_participants.find({"user_id": user_id})
        challenge_ids = []
        async for participant in participants_cursor:
            challenge_ids.append(participant["challenge_id"])
            print(f"Found participant record: {participant}")

        print(f"Found challenge_ids: {challenge_ids}")
        if not challenge_ids:
            print("No challenge_ids found, returning empty list")
            return {
                "success": True,
                "challenges": []
            }

        # 获取挑战详情
        from bson import ObjectId
        # 挑战ID是UUID字符串，不是ObjectId，直接使用字符串查询
        print(f"Challenge IDs for query: {challenge_ids}")
        challenges_cursor = db.challenges.find({"_id": {"$in": challenge_ids}})
        challenges = []

        async for challenge in challenges_cursor:
            challenge_id = str(challenge["_id"])
            challenge["_id"] = challenge_id

            # 获取参与者列表
            participants_cursor = db.challenge_participants.find({"challenge_id": challenge_id})
            participants = []
            async for participant in participants_cursor:
                participants.append(participant["user_id"])

            challenge["participants"] = participants

            # 计算排行榜
            leaderboard = {}
            for participant_id in participants:
                total_amount = 0
                start_date = challenge["start_date"]
                end_date = challenge["end_date"]

                # 将日期转换为字符串格式进行查询
                start_date_str = start_date.strftime("%Y-%m-%d")
                end_date_str = end_date.strftime("%Y-%m-%d")

                logs_cursor = db.water_logs.find({
                    "user_id": participant_id,
                    "date": {
                        "$gte": start_date_str,
                        "$lte": end_date_str
                    }
                })

                async for log in logs_cursor:
                    daily_total = log.get("total_today", 0)
                    total_amount += daily_total
                    print(f"User {participant_id} on {log.get('date')}: {daily_total}ml")

                print(f"User {participant_id} total in challenge: {total_amount}ml")
                leaderboard[participant_id] = total_amount

            challenge["leaderboard"] = leaderboard
            challenges.append(challenge)

        return {
            "success": True,
            "challenges": challenges
        }
    except Exception as e:
        print(f"Error getting user challenges: {e}")
        return {
            "success": False,
            "challenges": []
        }

def generate_challenge_code():
    """生成8位挑战分享码"""
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))

@app.post("/api/v1/challenges/create")
async def create_challenge(challenge_data: dict):
    """创建挑战"""
    try:
        # 生成唯一的8位分享码
        share_code = generate_challenge_code()

        # 确保分享码唯一
        while await db.challenges.find_one({"share_code": share_code}):
            share_code = generate_challenge_code()

        challenge = {
            "_id": str(uuid.uuid4()),
            "name": challenge_data.get("name", ""),
            "description": challenge_data.get("description", ""),
            "emoji": challenge_data.get("emoji", "🏆"),
            "start_date": datetime.fromisoformat(challenge_data.get("start_date", datetime.now().isoformat())),
            "end_date": datetime.fromisoformat(challenge_data.get("end_date", (datetime.now() + timedelta(days=7)).isoformat())),
            "target_amount": challenge_data.get("target_amount", 2000),
            "max_participants": challenge_data.get("max_participants", 10),
            "created_by": challenge_data.get("created_by", ""),
            "type": challenge_data.get("type", "daily"),
            "prizes": challenge_data.get("prizes", []),
            "is_active": challenge_data.get("is_active", True),
            "share_code": share_code,
            "created_at": datetime.now()
        }

        # 插入挑战
        result = await db.challenges.insert_one(challenge)
        challenge["_id"] = str(result.inserted_id)

        print(f"Created challenge: {challenge['_id']} - {challenge['name']}")

        return {
            "success": True,
            "challenge": challenge,
            "share_code": share_code,
            "message": "Challenge created successfully"
        }
    except Exception as e:
        print(f"Error creating challenge: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to create challenge: {e}")

@app.post("/api/v1/challenges/join-by-code")
async def join_challenge_by_code(join_data: dict):
    """通过分享码加入挑战"""
    try:
        share_code = join_data.get("share_code", "").upper().strip()
        user_id = join_data.get("user_id")

        if not share_code or not user_id:
            raise HTTPException(status_code=400, detail="Share code and user ID required")

        # 查找挑战
        challenge = await db.challenges.find_one({"share_code": share_code})
        if not challenge:
            raise HTTPException(status_code=404, detail="Challenge not found with this code")

        challenge_id = str(challenge["_id"])

        # 检查是否已经参与
        existing_participant = await db.challenge_participants.find_one({
            "challenge_id": challenge_id,
            "user_id": user_id
        })
        if existing_participant:
            raise HTTPException(status_code=400, detail="Already joined this challenge")

        # 检查挑战是否还能加入
        if not challenge.get("is_active", False):
            raise HTTPException(status_code=400, detail="Challenge is not active")

        # 检查参与者数量
        participant_count = await db.challenge_participants.count_documents({"challenge_id": challenge_id})
        if participant_count >= challenge.get("max_participants", 10):
            raise HTTPException(status_code=400, detail="Challenge is full")

        # 检查时间
        now = datetime.now()
        if now > challenge.get("end_date", now):
            raise HTTPException(status_code=400, detail="Challenge has ended")

        # 添加参与者
        await db.challenge_participants.insert_one({
            "challenge_id": challenge_id,
            "user_id": user_id,
            "joined_at": datetime.now()
        })

        # 创建通知
        notification = {
            "_id": str(uuid.uuid4()),
            "challenge_id": challenge_id,
            "user_id": user_id,
            "title": "Challenge Joined!",
            "message": f"You've joined the '{challenge['name']}' challenge via share code. Good luck!",
            "type": "challenge_update",
            "created_at": datetime.now(),
            "is_read": False
        }
        await db.notifications.insert_one(notification)

        return {
            "success": True,
            "challenge": {
                "id": challenge_id,
                "name": challenge["name"],
                "description": challenge["description"],
                "emoji": challenge["emoji"],
                "share_code": share_code
            },
            "message": f"Successfully joined '{challenge['name']}' challenge!"
        }

    except HTTPException:
        raise
    except Exception as e:
        print(f"Error joining challenge by code: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to join challenge: {e}")

@app.get("/api/v1/challenges/by-code/{share_code}")
async def get_challenge_by_code(share_code: str):
    """通过分享码获取挑战信息"""
    try:
        share_code = share_code.upper().strip()

        challenge = await db.challenges.find_one({"share_code": share_code})
        if not challenge:
            raise HTTPException(status_code=404, detail="Challenge not found with this code")

        # 获取参与者数量
        participant_count = await db.challenge_participants.count_documents({
            "challenge_id": str(challenge["_id"])
        })

        return {
            "success": True,
            "challenge": {
                "id": str(challenge["_id"]),
                "name": challenge["name"],
                "description": challenge["description"],
                "emoji": challenge["emoji"],
                "start_date": challenge["start_date"].isoformat(),
                "end_date": challenge["end_date"].isoformat(),
                "target_amount": challenge["target_amount"],
                "max_participants": challenge["max_participants"],
                "current_participants": participant_count,
                "created_by": challenge["created_by"],
                "type": challenge["type"],
                "prizes": challenge["prizes"],
                "is_active": challenge["is_active"],
                "share_code": share_code,
                "is_joinable": (
                    challenge["is_active"] and
                    participant_count < challenge["max_participants"] and
                    datetime.now() < challenge["end_date"]
                )
            }
        }

    except HTTPException:
        raise
    except Exception as e:
        print(f"Error getting challenge by code: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to get challenge: {e}")

@app.post("/api/v1/challenges/{challenge_id}/join")
async def join_challenge(challenge_id: str, join_data: dict):
    """加入挑战"""
    try:
        user_id = join_data.get("user_id")
        if not user_id:
            raise HTTPException(status_code=400, detail="User ID required")

        # 检查挑战是否存在
        from bson import ObjectId
        if ObjectId.is_valid(challenge_id):
            challenge = await db.challenges.find_one({"_id": ObjectId(challenge_id)})
        else:
            challenge = await db.challenges.find_one({"_id": challenge_id})

        if not challenge:
            raise HTTPException(status_code=404, detail="Challenge not found")

        # 检查是否已经参与
        existing_participant = await db.challenge_participants.find_one({
            "challenge_id": challenge_id,
            "user_id": user_id
        })
        if existing_participant:
            raise HTTPException(status_code=400, detail="Already joined this challenge")

        # 检查参与者数量
        participant_count = await db.challenge_participants.count_documents({"challenge_id": challenge_id})
        if participant_count >= challenge.get("max_participants", 10):
            raise HTTPException(status_code=400, detail="Challenge is full")

        # 添加参与者
        await db.challenge_participants.insert_one({
            "challenge_id": challenge_id,
            "user_id": user_id,
            "joined_at": datetime.now()
        })

        # 创建通知
        notification = {
            "_id": str(uuid.uuid4()),
            "challenge_id": challenge_id,
            "user_id": user_id,
            "title": "Challenge Joined!",
            "message": f"You've joined the '{challenge['name']}' challenge. Good luck!",
            "type": "challenge_update",
            "created_at": datetime.now(),
            "is_read": False
        }
        await db.notifications.insert_one(notification)

        print(f"User {user_id} joined challenge {challenge_id}")

        return {
            "success": True,
            "message": "Joined challenge successfully"
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error joining challenge: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to join challenge: {e}")

@app.post("/api/v1/challenges/{challenge_id}/leave")
async def leave_challenge(challenge_id: str, leave_data: dict):
    """离开挑战"""
    try:
        user_id = leave_data.get("user_id")
        if not user_id:
            raise HTTPException(status_code=400, detail="User ID required")

        # 检查挑战是否存在
        from bson import ObjectId
        if ObjectId.is_valid(challenge_id):
            challenge = await db.challenges.find_one({"_id": ObjectId(challenge_id)})
        else:
            challenge = await db.challenges.find_one({"_id": challenge_id})

        if not challenge:
            raise HTTPException(status_code=404, detail="Challenge not found")

        # 检查是否是参与者
        participant = await db.challenge_participants.find_one({
            "challenge_id": challenge_id,
            "user_id": user_id
        })
        if not participant:
            raise HTTPException(status_code=400, detail="Not a participant in this challenge")

        # 移除参与者
        await db.challenge_participants.delete_one({
            "challenge_id": challenge_id,
            "user_id": user_id
        })

        print(f"User {user_id} left challenge {challenge_id}")

        return {
            "success": True,
            "message": "Left challenge successfully"
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error leaving challenge: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to leave challenge: {e}")

# ========== 通知相关API ==========

@app.get("/api/v1/users/{user_id}/notifications")
async def get_user_notifications(user_id: str):
    """获取用户通知"""
    try:
        notifications_cursor = db.notifications.find({"user_id": user_id}).sort("created_at", -1)
        notifications = []

        async for notification in notifications_cursor:
            notification["_id"] = str(notification["_id"])
            notifications.append(notification)

        return {
            "success": True,
            "notifications": notifications
        }
    except Exception as e:
        print(f"Error getting notifications: {e}")
        return {
            "success": False,
            "notifications": []
        }

@app.put("/api/v1/notifications/{notification_id}/read")
async def mark_notification_as_read(notification_id: str):
    """标记通知为已读"""
    try:
        result = await db.notifications.update_one(
            {"_id": notification_id},
            {"$set": {"is_read": True}}
        )

        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Notification not found")

        print(f"Marked notification {notification_id} as read")
        return {"success": True, "message": "Notification marked as read"}
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error marking notification as read: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to mark notification as read: {e}")

@app.put("/api/v1/users/{user_id}/notifications/read-all")
async def mark_all_notifications_as_read(user_id: str):
    """标记所有通知为已读"""
    try:
        await db.notifications.update_many(
            {"user_id": user_id},
            {"$set": {"is_read": True}}
        )

        print(f"Marked all notifications as read for user {user_id}")

        return {
            "success": True,
            "message": "All notifications marked as read"
        }
    except Exception as e:
        print(f"Error marking all notifications as read: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to mark all notifications as read: {e}")

# ========== 提醒相关API ==========

@app.post("/api/v1/reminders/water")
async def set_water_reminders(reminder_data: dict):
    """设置饮水提醒"""
    try:
        user_id = reminder_data.get("user_id")
        if not user_id:
            raise HTTPException(status_code=400, detail="User ID required")

        reminder = {
            "_id": str(uuid.uuid4()),
            "user_id": user_id,
            "reminder_times": reminder_data.get("reminder_times", [9, 12, 15, 18]),
            "is_enabled": reminder_data.get("is_enabled", True),
            "message": reminder_data.get("message", "Time to drink water! 💧"),
            "weekdays": reminder_data.get("weekdays", [1, 2, 3, 4, 5, 6, 7]),
            "created_at": datetime.now()
        }

        # 更新或插入提醒设置
        await db.reminders.replace_one(
            {"user_id": user_id},
            reminder,
            upsert=True
        )

        print(f"Set water reminders for user {user_id}")

        return {
            "success": True,
            "message": "Water reminders set successfully"
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error setting water reminders: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to set water reminders: {e}")

@app.get("/api/v1/users/{user_id}/reminders")
async def get_water_reminders(user_id: str):
    """获取饮水提醒设置"""
    try:
        reminder = await db.reminders.find_one({"user_id": user_id})
        if reminder:
            reminder["_id"] = str(reminder["_id"])

        return {
            "success": True,
            "reminder": reminder
        }
    except Exception as e:
        print(f"Error getting water reminders: {e}")
        return {
            "success": False,
            "reminder": None
        }

# ========== 初始化示例挑战 ==========

async def initialize_sample_challenges():
    """初始化一些示例挑战"""
    try:
        # 检查是否已经有挑战
        existing_count = await db.challenges.count_documents({})
        if existing_count > 0:
            print(f"Found {existing_count} existing challenges, skipping initialization")
            return

        sample_challenges = [
            {
                "_id": str(uuid.uuid4()),
                "name": "7-Day Hydration Challenge",
                "description": "Drink your daily water goal for 7 consecutive days. Stay consistent and build a healthy habit!",
                "emoji": "💧",
                "start_date": datetime.now(),
                "end_date": datetime.now() + timedelta(days=7),
                "target_amount": 2000,
                "max_participants": 20,
                "type": "daily",
                "prizes": ["🏆 Hydration Champion", "💎 Premium Avatar"],
                "is_active": True,
                "created_by": "system",
                "created_at": datetime.now()
            },
            {
                "_id": str(uuid.uuid4()),
                "name": "Weekend Water Warriors",
                "description": "A fun weekend challenge to boost your hydration. Perfect for beginners!",
                "emoji": "⚡",
                "start_date": datetime.now(),
                "end_date": datetime.now() + timedelta(days=2),
                "target_amount": 1500,
                "max_participants": 15,
                "type": "weekly",
                "prizes": ["🥇 Weekend Warrior Badge"],
                "is_active": True,
                "created_by": "system",
                "created_at": datetime.now()
            },
            {
                "_id": str(uuid.uuid4()),
                "name": "Monthly Hydration Master",
                "description": "The ultimate 30-day challenge for serious water drinkers. Are you up for it?",
                "emoji": "🏆",
                "start_date": datetime.now(),
                "end_date": datetime.now() + timedelta(days=30),
                "target_amount": 2500,
                "max_participants": 50,
                "type": "monthly",
                "prizes": ["👑 Hydration Master Title", "🌟 Special Animation", "🎁 Mystery Prize"],
                "is_active": True,
                "created_by": "system",
                "created_at": datetime.now()
            }
        ]

        # 插入示例挑战
        await db.challenges.insert_many(sample_challenges)
        print(f"Initialized {len(sample_challenges)} sample challenges")

    except Exception as e:
        print(f"Error initializing sample challenges: {e}")

@app.on_event("startup")
async def startup_event():
    """应用启动时的初始化"""
    await initialize_sample_challenges()

if __name__ == "__main__":
    import uvicorn
    import os

    # 获取环境变量
    host = os.getenv("HOST", "0.0.0.0")  # Docker中使用0.0.0.0
    port = int(os.getenv("PORT", "8003"))

    print("Starting QuackPond MongoDB Server...")
    print(f"Server will run on http://{host}:{port}")
    print(f"API Documentation: http://{host}:{port}/docs")
    print(f"Health Check: http://{host}:{port}/health")

    uvicorn.run(app, host=host, port=port, log_level="info")
