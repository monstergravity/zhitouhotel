from datetime import datetime, date, timedelta
from typing import List, Dict, Any
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId
import secrets

from app.models.invite import Invite, Friendship


class FriendService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.invites = db.invites
        self.friendships = db.friendships
        self.users = db.users
        self.drink_logs = db.drink_logs

    async def create_invite(self, user_id: str, message: str = "Join me on QuackPond!") -> Dict[str, Any]:
        """Create an invite link"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Check if user exists
        user = await self.users.find_one({"_id": user_object_id})
        if not user:
            raise ValueError("User not found")

        # Create invite
        invite = Invite(
            inviter_id=user_object_id,
            message=message
        )
        
        result = await self.invites.insert_one(invite.dict(by_alias=True))
        
        return {
            "id": str(result.inserted_id),
            "code": invite.code,
            "message": invite.message,
            "expires_at": invite.expires_at,
            "inviter": {
                "id": str(user_object_id),
                "nickname": user.get("nickname", "Quacky"),
                "avatar": user.get("avatar")
            }
        }

    async def accept_invite(self, invite_code: str, user_id: str) -> Dict[str, Any]:
        """Accept a friend invite"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Find invite
        invite = await self.invites.find_one({
            "code": invite_code,
            "is_active": True,
            "expires_at": {"$gt": datetime.now()}
        })
        
        if not invite:
            raise ValueError("Invalid or expired invite code")

        if invite["used_by"]:
            raise ValueError("Invite code already used")

        inviter_id = invite["inviter_id"]
        
        # Can't add yourself as friend
        if str(inviter_id) == str(user_object_id):
            raise ValueError("Cannot add yourself as friend")

        # Check if already friends
        existing_friendship = await self.friendships.find_one({
            "$or": [
                {"user1_id": inviter_id, "user2_id": user_object_id},
                {"user1_id": user_object_id, "user2_id": inviter_id}
            ]
        })
        
        if existing_friendship:
            raise ValueError("Already friends with this user")

        # Create friendship
        friendship = Friendship(
            user1_id=inviter_id,
            user2_id=user_object_id
        )
        await self.friendships.insert_one(friendship.dict(by_alias=True))

        # Update both users' friends lists
        await self.users.update_one(
            {"_id": inviter_id},
            {"$addToSet": {"friends": str(user_object_id)}}
        )
        await self.users.update_one(
            {"_id": user_object_id},
            {"$addToSet": {"friends": str(inviter_id)}}
        )

        # Mark invite as used
        await self.invites.update_one(
            {"_id": invite["_id"]},
            {
                "$set": {
                    "used_by": user_object_id,
                    "used_at": datetime.now(),
                    "is_active": False
                }
            }
        )

        # Get inviter info
        inviter = await self.users.find_one({"_id": inviter_id})
        
        return {
            "friend": {
                "id": str(inviter_id),
                "nickname": inviter.get("nickname", "Quacky"),
                "avatar": inviter.get("avatar")
            }
        }

    async def get_friends(self, user_id: str) -> List[Dict[str, Any]]:
        """Get user's friends list"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        user = await self.users.find_one({"_id": user_object_id})
        if not user:
            raise ValueError("User not found")

        friend_ids = user.get("friends", [])
        if not friend_ids:
            return []

        # Convert string IDs to ObjectIds
        friend_object_ids = [ObjectId(fid) for fid in friend_ids if ObjectId.is_valid(fid)]
        
        # Get friends data
        friends = await self.users.find({
            "_id": {"$in": friend_object_ids}
        }).to_list(length=None)

        friends_list = []
        for friend in friends:
            # Get recent activity
            recent_log = await self.drink_logs.find_one(
                {"user_id": friend["_id"]},
                sort=[("date", -1)]
            )
            
            friends_list.append({
                "id": str(friend["_id"]),
                "nickname": friend.get("nickname", "Quacky"),
                "avatar": friend.get("avatar"),
                "goal": friend.get("goal", 2000),
                "last_active": recent_log["date"] if recent_log else None,
                "last_total": recent_log["total_today"] if recent_log else 0
            })

        return friends_list

    async def remove_friend(self, user_id: str, friend_id: str) -> bool:
        """Remove a friend"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id
            
        if isinstance(friend_id, str):
            friend_object_id = ObjectId(friend_id)
        else:
            friend_object_id = friend_id

        # Remove friendship record
        await self.friendships.delete_one({
            "$or": [
                {"user1_id": user_object_id, "user2_id": friend_object_id},
                {"user1_id": friend_object_id, "user2_id": user_object_id}
            ]
        })

        # Remove from both users' friends lists
        await self.users.update_one(
            {"_id": user_object_id},
            {"$pull": {"friends": str(friend_object_id)}}
        )
        await self.users.update_one(
            {"_id": friend_object_id},
            {"$pull": {"friends": str(user_object_id)}}
        )

        return True

    async def get_friends_leaderboard(self, user_id: str, period: str = "week") -> List[Dict[str, Any]]:
        """Get leaderboard for user's friends"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id

        # Get user and friends
        user = await self.users.find_one({"_id": user_object_id})
        if not user:
            raise ValueError("User not found")

        friend_ids = user.get("friends", [])
        all_user_ids = [user_object_id] + [ObjectId(fid) for fid in friend_ids if ObjectId.is_valid(fid)]

        # Calculate date range
        if period == "week":
            days = 7
        elif period == "month":
            days = 30
        else:
            days = 7

        end_date = date.today()
        start_date = end_date - timedelta(days=days-1)

        # Get water consumption for all users in the period
        pipeline = [
            {
                "$match": {
                    "user_id": {"$in": all_user_ids},
                    "date": {
                        "$gte": start_date.isoformat(),
                        "$lte": end_date.isoformat()
                    }
                }
            },
            {
                "$group": {
                    "_id": "$user_id",
                    "total_water": {"$sum": "$total_today"},
                    "days_logged": {"$sum": 1}
                }
            }
        ]

        consumption_data = await self.drink_logs.aggregate(pipeline).to_list(length=None)
        consumption_dict = {str(item["_id"]): item for item in consumption_data}

        # Build leaderboard
        leaderboard = []
        for uid in all_user_ids:
            user_data = await self.users.find_one({"_id": uid})
            if not user_data:
                continue

            consumption = consumption_dict.get(str(uid), {"total_water": 0, "days_logged": 0})
            
            leaderboard.append({
                "id": str(uid),
                "nickname": user_data.get("nickname", "Quacky"),
                "avatar": user_data.get("avatar"),
                "total_water": consumption["total_water"],
                "days_logged": consumption["days_logged"],
                "average_daily": round(consumption["total_water"] / days, 1) if days > 0 else 0,
                "is_current_user": str(uid) == str(user_object_id)
            })

        # Sort by total water consumed
        leaderboard.sort(key=lambda x: x["total_water"], reverse=True)
        
        # Add rank
        for i, entry in enumerate(leaderboard):
            entry["rank"] = i + 1

        return leaderboard
