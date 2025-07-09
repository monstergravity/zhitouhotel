from typing import List, Dict, Any, Optional
from datetime import datetime, timedelta
from bson import ObjectId
import random

class GroupService:
    def __init__(self, db):
        self.db = db
        self.groups = db.groups
        self.users = db.users
        self.water_logs = db.water_logs
        self.group_members = db.group_members
        self.notifications = db.notifications

    async def create_group(self, group_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new group challenge"""
        creator_id = group_data.get("creator_id")
        if isinstance(creator_id, str):
            creator_id = ObjectId(creator_id)
        
        # Check if creator exists
        creator = await self.users.find_one({"_id": creator_id})
        if not creator:
            raise ValueError("Creator not found")
        
        # Calculate start and end dates
        start_date = datetime.now()
        if "start_date" in group_data:
            start_date = datetime.fromisoformat(group_data["start_date"].replace("Z", "+00:00"))
        
        duration = int(group_data.get("duration", 7))
        end_date = start_date + timedelta(days=duration)
        
        # Create group document
        new_group = {
            "name": group_data["name"],
            "description": group_data.get("description", ""),
            "creator_id": creator_id,
            "goal": int(group_data["goal"]),
            "start_date": start_date,
            "end_date": end_date,
            "duration": duration,
            "max_members": int(group_data.get("max_members", 20)),
            "prize": group_data.get("prize", "Group Badge"),
            "created_at": datetime.now(),
            "total_progress": 0,
            "member_count": 1,  # Creator is first member
            "status": "active" if start_date <= datetime.now() else "pending"
        }
        
        result = await self.groups.insert_one(new_group)
        group_id = result.inserted_id
        
        # Add creator as first member
        await self.group_members.insert_one({
            "group_id": group_id,
            "user_id": creator_id,
            "role": "creator",
            "joined_at": datetime.now(),
            "progress": 0
        })
        
        # Update the group with member_ids array for easier querying
        await self.groups.update_one(
            {"_id": group_id},
            {"$set": {"member_ids": [creator_id]}}
        )
        
        return {
            "id": str(group_id),
            "name": new_group["name"],
            "message": "Group challenge created successfully!"
        }

    async def join_group(self, user_id: str, group_id: str) -> Dict[str, Any]:
        """Join a group challenge"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id
            
        if isinstance(group_id, str):
            group_object_id = ObjectId(group_id)
        else:
            group_object_id = group_id
        
        # Check if user exists
        user = await self.users.find_one({"_id": user_object_id})
        if not user:
            raise ValueError("User not found")
        
        # Check if group exists and is active
        group = await self.groups.find_one({"_id": group_object_id})
        if not group:
            raise ValueError("Group not found")
        
        if group["status"] != "active" and group["status"] != "pending":
            raise ValueError("This group challenge is no longer active")
        
        # Check if user is already a member
        existing_member = await self.group_members.find_one({
            "group_id": group_object_id,
            "user_id": user_object_id
        })
        
        if existing_member:
            raise ValueError("You are already a member of this group")
        
        # Check if group is full
        if group["member_count"] >= group["max_members"]:
            raise ValueError("This group is already full")
        
        # Add user as member
        await self.group_members.insert_one({
            "group_id": group_object_id,
            "user_id": user_object_id,
            "role": "member",
            "joined_at": datetime.now(),
            "progress": 0
        })
        
        # Update group member count and member_ids array
        await self.groups.update_one(
            {"_id": group_object_id},
            {
                "$inc": {"member_count": 1},
                "$push": {"member_ids": user_object_id}
            }
        )
        
        return {
            "success": True,
            "message": f"You've joined {group['name']}!",
            "group": {
                "id": str(group_object_id),
                "name": group["name"],
                "end_date": group["end_date"],
                "goal": group["goal"],
                "prize": group["prize"]
            }
        }

    async def get_active_groups(self, user_id: str) -> List[Dict[str, Any]]:
        """Get active group challenges for a user"""
        if isinstance(user_id, str):
            user_object_id = ObjectId(user_id)
        else:
            user_object_id = user_id
        
        # Find groups where user is a member
        member_records = await self.group_members.find({"user_id": user_object_id}).to_list(None)
        group_ids = [record["group_id"] for record in member_records]
        
        if not group_ids:
            return []
        
        # Get active groups
        groups = await self.groups.find({
            "_id": {"$in": group_ids},
            "status": {"$in": ["active", "pending"]},
            "end_date": {"$gte":