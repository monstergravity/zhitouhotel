#!/usr/bin/env python3
"""
QuackPond内存版后端服务器
用于演示所有游戏化功能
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

app = FastAPI(title="QuackPond Memory API")

# 启用CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 内存数据存储
users_db = {}
water_logs_db = {}
achievements_db = {}
invites_db = {}

# 创建默认用户
default_user = {
    "_id": "offline_user",
    "id": "offline_user",
    "uuid": "offline_user",
    "nickname": "Quacky",
    "email": "",
    "avatar": "🦆",
    "goal": 2000,
    "cup_size": 250,
    "created_at": datetime.now().isoformat(),
    "invite_code": "DEMO1234",
    "invited_by": None,
    "friends": [],
    "total_invites": 0
}
users_db["offline_user"] = default_user

# 添加之前创建的用户ID
existing_user = {
    "_id": "a546165e-67f1-4b52-a92b-b27412ebf0e2",
    "id": "a546165e-67f1-4b52-a92b-b27412ebf0e2",
    "uuid": "a546165e-67f1-4b52-a92b-b27412ebf0e2",
    "nickname": "Quacky",
    "email": "",
    "avatar": "🦆",
    "goal": 2000,
    "cup_size": 250,
    "created_at": datetime.now().isoformat(),
    "invite_code": "QUACK123",
    "invited_by": None,
    "friends": [],
    "total_invites": 0
}
users_db["a546165e-67f1-4b52-a92b-b27412ebf0e2"] = existing_user

# 创建一些测试朋友
test_friend1 = {
    "_id": "friend_001",
    "id": "friend_001",
    "uuid": "friend_001",
    "nickname": "Alice Duck",
    "email": "alice@example.com",
    "avatar": "🐥",
    "goal": 2500,
    "cup_size": 300,
    "created_at": datetime.now().isoformat(),
    "invite_code": "ALICE123",
    "invited_by": None,
    "friends": [],
    "total_invites": 1
}
users_db["friend_001"] = test_friend1

test_friend2 = {
    "_id": "friend_002",
    "id": "friend_002",
    "uuid": "friend_002",
    "nickname": "Bob Swan",
    "email": "bob@example.com",
    "avatar": "🦢",
    "goal": 1800,
    "cup_size": 200,
    "created_at": datetime.now().isoformat(),
    "invite_code": "BOBSWAN1",
    "invited_by": None,
    "friends": [],
    "total_invites": 2
}
users_db["friend_002"] = test_friend2

# 为测试朋友添加一些饮水记录
today_str = datetime.now().strftime("%Y-%m-%d")
water_logs_db["friend_001"] = {
    today_str: {
        "user_id": "friend_001",
        "date": today_str,
        "logs": [
            {"id": "log1", "amount": 300, "time": "08:00", "timestamp": datetime.now().isoformat()},
            {"id": "log2", "amount": 250, "time": "10:30", "timestamp": datetime.now().isoformat()},
            {"id": "log3", "amount": 400, "time": "14:00", "timestamp": datetime.now().isoformat()},
        ],
        "total_today": 950,
        "created_at": datetime.now().isoformat()
    }
}

water_logs_db["friend_002"] = {
    today_str: {
        "user_id": "friend_002",
        "date": today_str,
        "logs": [
            {"id": "log1", "amount": 200, "time": "09:00", "timestamp": datetime.now().isoformat()},
            {"id": "log2", "amount": 200, "time": "12:00", "timestamp": datetime.now().isoformat()},
            {"id": "log3", "amount": 200, "time": "15:00", "timestamp": datetime.now().isoformat()},
            {"id": "log4", "amount": 200, "time": "18:00", "timestamp": datetime.now().isoformat()},
        ],
        "total_today": 800,
        "created_at": datetime.now().isoformat()
    }
}

# 头像解锁系统
AVATAR_UNLOCK_REQUIREMENTS = {
    '🦆': {'days': 0, 'name': 'Starter Duck'},
    '🐥': {'days': 1, 'name': 'Baby Chick'},
    '🐣': {'days': 3, 'name': 'Hatching'},
    '🦢': {'days': 7, 'name': 'Elegant Swan'},
    '🐧': {'days': 14, 'name': 'Cool Penguin'},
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

# API端点
@app.get("/")
async def root():
    return {"message": "QuackPond Memory API", "status": "running"}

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
        "created_at": datetime.now().isoformat(),
        "invite_code": generate_invite_code(),
        "invited_by": None,
        "friends": [],
        "total_invites": 0
    }
    
    users_db[user_id] = user
    print(f"Created user: {user_id}")
    return {"success": True, "user": user}

@app.post("/api/v1/water/log")
async def log_water(log_data: WaterLog):
    user_id = log_data.user_id
    amount = log_data.amount
    now = datetime.now()
    date_str = now.strftime("%Y-%m-%d")
    time_str = now.strftime("%H:%M")
    
    # 初始化用户的日志
    if user_id not in water_logs_db:
        water_logs_db[user_id] = {}
    
    if date_str not in water_logs_db[user_id]:
        water_logs_db[user_id][date_str] = {
            "user_id": user_id,
            "date": date_str,
            "logs": [],
            "total_today": 0,
            "created_at": now.isoformat()
        }
    
    # 添加新记录
    log_entry = {
        "id": str(uuid.uuid4()),
        "amount": amount,
        "time": time_str,
        "timestamp": now.isoformat()
    }
    
    water_logs_db[user_id][date_str]["logs"].append(log_entry)
    water_logs_db[user_id][date_str]["total_today"] += amount
    
    print(f"Logged {amount}ml for user {user_id}")
    
    return {
        "success": True,
        "data": {
            "amount": amount,
            "time": time_str,
            "date": date_str,
            "total_today": water_logs_db[user_id][date_str]["total_today"]
        }
    }

@app.get("/api/v1/water/progress/{user_id}")
async def get_progress(user_id: str):
    date_str = datetime.now().strftime("%Y-%m-%d")
    
    # 获取用户信息
    user = users_db.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    goal = user.get("goal", 2000)
    
    # 获取今日记录
    if user_id in water_logs_db and date_str in water_logs_db[user_id]:
        today_log = water_logs_db[user_id][date_str]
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
        
        if user_id in water_logs_db and date_str in water_logs_db[user_id]:
            log = water_logs_db[user_id][date_str]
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

@app.put("/api/v1/users/{user_id}")
async def update_user(user_id: str, update_data: UserUpdate):
    user = users_db.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # 更新用户信息
    if update_data.nickname is not None:
        user["nickname"] = update_data.nickname
    if update_data.email is not None:
        user["email"] = update_data.email
    if update_data.avatar is not None:
        # 检查头像是否已解锁
        unlocked_avatars = get_unlocked_avatars(user_id)
        unlocked_emojis = [a['emoji'] for a in unlocked_avatars if a['unlocked']]
        if update_data.avatar not in unlocked_emojis:
            raise HTTPException(status_code=400, detail="Avatar not unlocked")
        user["avatar"] = update_data.avatar
    if update_data.goal is not None:
        user["goal"] = update_data.goal
    if update_data.cup_size is not None:
        user["cup_size"] = update_data.cup_size
    
    print(f"Updated user {user_id}")
    return {"success": True, "user": user}

# 新的API端点
@app.get("/api/v1/users/{user_id}/avatars")
async def get_user_avatars(user_id: str):
    """获取用户的头像解锁状态"""
    unlocked_avatars = get_unlocked_avatars(user_id)
    streak = get_user_streak(user_id)

    return {
        "success": True,
        "avatars": unlocked_avatars,
        "current_streak": streak
    }

@app.post("/api/v1/invites/create")
async def create_invite(invite_data: InviteCreate):
    """创建邀请码"""
    user = users_db.get(invite_data.user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    invite_code = user.get("invite_code")
    if not invite_code:
        invite_code = generate_invite_code()
        user["invite_code"] = invite_code

    print(f"Created invite code {invite_code} for user {invite_data.user_id}")
    return {
        "success": True,
        "invite_code": invite_code,
        "message": "Share this code with your friends!"
    }

@app.post("/api/v1/invites/accept")
async def accept_invite(invite_data: InviteAccept):
    """接受邀请码"""
    # 查找邀请者
    inviter = None
    inviter_id = None
    for uid, user in users_db.items():
        if user.get("invite_code") == invite_data.invite_code:
            inviter = user
            inviter_id = uid
            break

    if not inviter:
        raise HTTPException(status_code=404, detail="Invalid invite code")

    # 查找被邀请者
    invitee = users_db.get(invite_data.user_id)
    if not invitee:
        raise HTTPException(status_code=404, detail="User not found")

    # 检查是否已经是朋友
    if inviter_id in invitee.get("friends", []):
        raise HTTPException(status_code=400, detail="Already friends")

    # 更新双方的朋友列表
    if "friends" not in inviter:
        inviter["friends"] = []
    if "friends" not in invitee:
        invitee["friends"] = []

    inviter["friends"].append(invite_data.user_id)
    inviter["total_invites"] = inviter.get("total_invites", 0) + 1

    invitee["friends"].append(inviter_id)
    invitee["invited_by"] = inviter_id

    print(f"User {invite_data.user_id} accepted invite from {inviter_id}")
    return {
        "success": True,
        "message": f"You are now friends with {inviter['nickname']}!",
        "friend": {
            "id": inviter_id,
            "nickname": inviter["nickname"],
            "avatar": inviter["avatar"]
        }
    }

@app.get("/api/v1/users/{user_id}/friends")
async def get_friends(user_id: str):
    """获取用户的朋友列表"""
    user = users_db.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    friend_ids = user.get("friends", [])
    friends = []

    for friend_id in friend_ids:
        friend = users_db.get(friend_id)
        if friend:
            # 获取朋友的今日进度
            today_str = datetime.now().strftime("%Y-%m-%d")
            today_progress = 0
            if friend_id in water_logs_db and today_str in water_logs_db[friend_id]:
                today_progress = water_logs_db[friend_id][today_str]["total_today"]

            friends.append({
                "id": friend_id,
                "nickname": friend.get("nickname", "Friend"),
                "avatar": friend.get("avatar", "🦆"),
                "goal": friend.get("goal", 2000),
                "today_progress": today_progress,
                "streak": 0  # 简化版本，不计算连续天数
            })

    return {
        "success": True,
        "friends": friends,
        "total_friends": len(friends)
    }

@app.post("/api/v1/achievements/{user_id}/check")
async def check_achievements(user_id: str):
    """检查新成就"""
    achievements = []
    streak = get_user_streak(user_id)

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

@app.get("/api/v1/water/analysis/{user_id}")
async def get_intake_analysis(user_id: str):
    """获取用户喝水习惯分析"""
    user_logs = water_logs_db.get(user_id, {})

    if not user_logs:
        return {
            "success": True,
            "analysis": {
                "total_days": 0,
                "average_daily": 0,
                "peak_hour": 12,
                "most_active_period": "morning",
                "hourly_pattern": [0] * 24,
                "daily_totals": [],
                "total_logs": 0,
            }
        }

    # 计算每小时模式
    hourly_pattern = [0] * 24
    total_logs = 0
    total_amount = 0

    for date_str, day_data in user_logs.items():
        # day_data应该是包含logs数组的对象
        if isinstance(day_data, dict) and 'logs' in day_data:
            logs = day_data['logs']
            for log in logs:
                total_logs += 1
                total_amount += log['amount']
                try:
                    # 假设时间格式为 "HH:MM"
                    hour = int(log['time'].split(':')[0])
                    hourly_pattern[hour] += log['amount']
                except:
                    # 如果时间解析失败，默认为12点
                    hourly_pattern[12] += log['amount']

    # 找到峰值小时
    peak_hour = hourly_pattern.index(max(hourly_pattern)) if max(hourly_pattern) > 0 else 12

    # 确定最活跃时间段
    morning_total = sum(hourly_pattern[6:12])
    afternoon_total = sum(hourly_pattern[12:18])
    evening_total = sum(hourly_pattern[18:24])

    if morning_total >= afternoon_total and morning_total >= evening_total:
        most_active_period = "morning"
    elif afternoon_total >= evening_total:
        most_active_period = "afternoon"
    else:
        most_active_period = "evening"

    # 计算总量和平均值
    total_days = len(user_logs) if user_logs else 1
    average_daily = total_amount / total_days if total_days > 0 else 0

    return {
        "success": True,
        "analysis": {
            "total_days": total_days,
            "average_daily": average_daily,
            "peak_hour": peak_hour,
            "most_active_period": most_active_period,
            "hourly_pattern": hourly_pattern,
            "daily_totals": [total_amount],
            "total_logs": total_logs,
        }
    }

@app.post("/api/v1/users/{user_id}/badges/{badge_type}")
async def award_badge(user_id: str, badge_type: str):
    """颁发徽章"""
    return {
        "success": True,
        "message": f"Badge {badge_type} awarded to user {user_id}",
        "badge": {
            "type": badge_type,
            "name": badge_type.replace('_', ' ').title(),
            "icon": "🏆",
            "color": "#FFD700"
        }
    }

@app.put("/api/v1/users/{user_id}")
async def update_user(user_id: str, user_data: dict):
    """更新用户信息"""
    user = users_db.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 更新用户信息
    if 'nickname' in user_data:
        user['nickname'] = user_data['nickname']
    if 'email' in user_data:
        user['email'] = user_data['email']
    if 'avatar' in user_data:
        user['avatar'] = user_data['avatar']
    if 'goal' in user_data:
        user['goal'] = user_data['goal']
    if 'cup_size' in user_data:
        user['cup_size'] = user_data['cup_size']

    print(f"Updated user {user_id}")
    return {
        "success": True,
        "message": "User updated successfully",
        "user": user
    }

@app.put("/api/v1/users/{user_id}/settings")
async def update_user_settings(user_id: str, settings: dict):
    """更新用户设置"""
    user = users_db.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 更新用户信息
    if 'nickname' in settings:
        user['nickname'] = settings['nickname']
    if 'email' in settings:
        user['email'] = settings['email']
    if 'avatar' in settings:
        user['avatar'] = settings['avatar']
    if 'goal' in settings:
        user['goal'] = settings['goal']
    if 'cup_size' in settings:
        user['cup_size'] = settings['cup_size']

    return {
        "success": True,
        "message": "Settings updated successfully",
        "user": user
    }

# 邀请和朋友相关的数据存储
invites_db = {}  # 存储邀请码
friends_db = {}  # 存储朋友关系

# 挑战相关的数据存储
challenges_db = {}  # 存储挑战
challenge_participants_db = {}  # 存储挑战参与者
notifications_db = {}  # 存储通知
reminders_db = {}  # 存储提醒设置

# ========== 挑战相关API ==========

@app.get("/api/v1/challenges/active")
async def get_active_challenges():
    """获取活跃的挑战"""
    try:
        active_challenges = []
        current_time = datetime.now()

        for challenge_id, challenge in challenges_db.items():
            end_date = datetime.fromisoformat(challenge['end_date'].replace('Z', '+00:00'))
            if challenge.get('is_active', False) and end_date > current_time:
                # 计算参与者数量
                participants = challenge_participants_db.get(challenge_id, [])
                challenge['participants'] = participants

                # 计算排行榜
                leaderboard = {}
                for participant_id in participants:
                    # 计算该参与者在挑战期间的总饮水量
                    total_amount = 0
                    user_logs = water_logs_db.get(participant_id, {})
                    start_date = datetime.fromisoformat(challenge['start_date'].replace('Z', '+00:00'))

                    for date_str, day_data in user_logs.items():
                        log_date = datetime.strptime(date_str, '%Y-%m-%d')
                        if start_date <= log_date <= end_date:
                            if isinstance(day_data, dict) and 'logs' in day_data:
                                for log in day_data['logs']:
                                    total_amount += log['amount']

                    leaderboard[participant_id] = total_amount

                challenge['leaderboard'] = leaderboard
                active_challenges.append(challenge)

        return {
            "success": True,
            "challenges": active_challenges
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
        user_challenges = []

        for challenge_id, challenge in challenges_db.items():
            participants = challenge_participants_db.get(challenge_id, [])
            if user_id in participants:
                challenge['participants'] = participants

                # 计算排行榜
                leaderboard = {}
                for participant_id in participants:
                    total_amount = 0
                    user_logs = water_logs_db.get(participant_id, {})
                    start_date = datetime.fromisoformat(challenge['start_date'].replace('Z', '+00:00'))
                    end_date = datetime.fromisoformat(challenge['end_date'].replace('Z', '+00:00'))

                    for date_str, day_data in user_logs.items():
                        log_date = datetime.strptime(date_str, '%Y-%m-%d')
                        if start_date <= log_date <= end_date:
                            if isinstance(day_data, dict) and 'logs' in day_data:
                                for log in day_data['logs']:
                                    total_amount += log['amount']

                    leaderboard[participant_id] = total_amount

                challenge['leaderboard'] = leaderboard
                user_challenges.append(challenge)

        return {
            "success": True,
            "challenges": user_challenges
        }
    except Exception as e:
        print(f"Error getting user challenges: {e}")
        return {
            "success": False,
            "challenges": []
        }

@app.post("/api/v1/challenges/create")
async def create_challenge(challenge_data: dict):
    """创建挑战"""
    try:
        challenge_id = str(uuid.uuid4())

        challenge = {
            "id": challenge_id,
            "name": challenge_data.get("name", ""),
            "description": challenge_data.get("description", ""),
            "emoji": challenge_data.get("emoji", "🏆"),
            "start_date": challenge_data.get("start_date", datetime.now().isoformat()),
            "end_date": challenge_data.get("end_date", (datetime.now() + timedelta(days=7)).isoformat()),
            "target_amount": challenge_data.get("target_amount", 2000),
            "max_participants": challenge_data.get("max_participants", 10),
            "created_by": challenge_data.get("created_by", ""),
            "type": challenge_data.get("type", "daily"),
            "prizes": challenge_data.get("prizes", []),
            "is_active": challenge_data.get("is_active", True),
            "created_at": datetime.now().isoformat()
        }

        challenges_db[challenge_id] = challenge
        challenge_participants_db[challenge_id] = []

        print(f"Created challenge: {challenge_id} - {challenge['name']}")

        return {
            "success": True,
            "challenge": challenge,
            "message": "Challenge created successfully"
        }
    except Exception as e:
        print(f"Error creating challenge: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to create challenge: {e}")

@app.post("/api/v1/challenges/{challenge_id}/join")
async def join_challenge(challenge_id: str, join_data: dict):
    """加入挑战"""
    try:
        user_id = join_data.get("user_id")
        if not user_id:
            raise HTTPException(status_code=400, detail="User ID required")

        challenge = challenges_db.get(challenge_id)
        if not challenge:
            raise HTTPException(status_code=404, detail="Challenge not found")

        participants = challenge_participants_db.get(challenge_id, [])

        if user_id in participants:
            raise HTTPException(status_code=400, detail="Already joined this challenge")

        if len(participants) >= challenge.get("max_participants", 10):
            raise HTTPException(status_code=400, detail="Challenge is full")

        participants.append(user_id)
        challenge_participants_db[challenge_id] = participants

        # 创建通知
        notification_id = str(uuid.uuid4())
        notification = {
            "id": notification_id,
            "challenge_id": challenge_id,
            "user_id": user_id,
            "title": "Challenge Joined!",
            "message": f"You've joined the '{challenge['name']}' challenge. Good luck!",
            "type": "challenge_update",
            "created_at": datetime.now().isoformat(),
            "is_read": False
        }

        if user_id not in notifications_db:
            notifications_db[user_id] = []
        notifications_db[user_id].append(notification)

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

        challenge = challenges_db.get(challenge_id)
        if not challenge:
            raise HTTPException(status_code=404, detail="Challenge not found")

        participants = challenge_participants_db.get(challenge_id, [])

        if user_id not in participants:
            raise HTTPException(status_code=400, detail="Not a participant in this challenge")

        participants.remove(user_id)
        challenge_participants_db[challenge_id] = participants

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
        user_notifications = notifications_db.get(user_id, [])

        # 按时间倒序排列
        user_notifications.sort(key=lambda x: x['created_at'], reverse=True)

        return {
            "success": True,
            "notifications": user_notifications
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
        # 查找通知
        for user_id, notifications in notifications_db.items():
            for notification in notifications:
                if notification['id'] == notification_id:
                    notification['is_read'] = True
                    print(f"Marked notification {notification_id} as read")
                    return {"success": True, "message": "Notification marked as read"}

        raise HTTPException(status_code=404, detail="Notification not found")
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error marking notification as read: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to mark notification as read: {e}")

@app.put("/api/v1/users/{user_id}/notifications/read-all")
async def mark_all_notifications_as_read(user_id: str):
    """标记所有通知为已读"""
    try:
        user_notifications = notifications_db.get(user_id, [])

        for notification in user_notifications:
            notification['is_read'] = True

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
            "id": str(uuid.uuid4()),
            "user_id": user_id,
            "reminder_times": reminder_data.get("reminder_times", [9, 12, 15, 18]),
            "is_enabled": reminder_data.get("is_enabled", True),
            "message": reminder_data.get("message", "Time to drink water! 💧"),
            "weekdays": reminder_data.get("weekdays", [1, 2, 3, 4, 5, 6, 7])
        }

        reminders_db[user_id] = reminder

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
        reminder = reminders_db.get(user_id)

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

# ========== 初始化一些示例挑战 ==========

def initialize_sample_challenges():
    """初始化一些示例挑战"""
    sample_challenges = [
        {
            "name": "7-Day Hydration Challenge",
            "description": "Drink your daily water goal for 7 consecutive days. Stay consistent and build a healthy habit!",
            "emoji": "💧",
            "start_date": datetime.now().isoformat(),
            "end_date": (datetime.now() + timedelta(days=7)).isoformat(),
            "target_amount": 2000,
            "max_participants": 20,
            "type": "daily",
            "prizes": ["🏆 Hydration Champion", "💎 Premium Avatar"],
            "is_active": True
        },
        {
            "name": "Weekend Water Warriors",
            "description": "A fun weekend challenge to boost your hydration. Perfect for beginners!",
            "emoji": "⚡",
            "start_date": datetime.now().isoformat(),
            "end_date": (datetime.now() + timedelta(days=2)).isoformat(),
            "target_amount": 1500,
            "max_participants": 15,
            "type": "weekly",
            "prizes": ["🥇 Weekend Warrior Badge"],
            "is_active": True
        },
        {
            "name": "Monthly Hydration Master",
            "description": "The ultimate 30-day challenge for serious water drinkers. Are you up for it?",
            "emoji": "🏆",
            "start_date": datetime.now().isoformat(),
            "end_date": (datetime.now() + timedelta(days=30)).isoformat(),
            "target_amount": 2500,
            "max_participants": 50,
            "type": "monthly",
            "prizes": ["👑 Hydration Master Title", "🌟 Special Animation", "🎁 Mystery Prize"],
            "is_active": True
        }
    ]

    for challenge_data in sample_challenges:
        challenge_id = str(uuid.uuid4())
        challenge_data["id"] = challenge_id
        challenge_data["created_by"] = "system"
        challenge_data["created_at"] = datetime.now().isoformat()

        challenges_db[challenge_id] = challenge_data
        challenge_participants_db[challenge_id] = []

    print(f"Initialized {len(sample_challenges)} sample challenges")

# 在服务器启动时初始化示例挑战
initialize_sample_challenges()

if __name__ == "__main__":
    import uvicorn
    print("Starting QuackPond Memory Server...")
    print("API Documentation: http://localhost:8003/docs")
    uvicorn.run(app, host="127.0.0.1", port=8004, log_level="info")
