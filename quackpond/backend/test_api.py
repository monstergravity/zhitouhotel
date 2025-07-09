#!/usr/bin/env python3
"""
Simple API test script for QuackPond backend
Run with: python test_api.py
"""

import asyncio
import httpx
import json
from datetime import datetime


BASE_URL = "http://localhost:8000"


async def test_api():
    """Test the QuackPond API endpoints"""
    async with httpx.AsyncClient() as client:
        print("🧪 Testing QuackPond API...")
        
        # Test health check
        print("\n1. Testing health check...")
        try:
            response = await client.get(f"{BASE_URL}/health")
            print(f"✅ Health check: {response.status_code} - {response.json()}")
        except Exception as e:
            print(f"❌ Health check failed: {e}")
            return
        
        # Test root endpoint
        print("\n2. Testing root endpoint...")
        try:
            response = await client.get(f"{BASE_URL}/")
            print(f"✅ Root endpoint: {response.status_code} - {response.json()}")
        except Exception as e:
            print(f"❌ Root endpoint failed: {e}")
        
        # Test user registration (anonymous)
        print("\n3. Testing anonymous user registration...")
        try:
            register_data = {
                "goal": 2000,
                "cup_size": 250
            }
            response = await client.post(f"{BASE_URL}/api/v1/users/register", json=register_data)
            if response.status_code == 200:
                user_data = response.json()
                user_id = user_data["user"]["id"]
                print(f"✅ User registered: {user_id}")
                
                # Test water logging
                print("\n4. Testing water logging...")
                log_data = {
                    "user_id": user_id,
                    "amount": 250
                }
                response = await client.post(f"{BASE_URL}/api/v1/water/log", json=log_data)
                if response.status_code == 200:
                    print(f"✅ Water logged: {response.json()}")
                    
                    # Test progress check
                    print("\n5. Testing progress check...")
                    response = await client.get(f"{BASE_URL}/api/v1/water/progress/{user_id}")
                    if response.status_code == 200:
                        progress = response.json()
                        print(f"✅ Progress: {progress['total_today']}ml / {progress['goal']}ml ({progress['progress_percentage']}%)")
                    else:
                        print(f"❌ Progress check failed: {response.status_code}")
                        
                    # Test achievements check
                    print("\n6. Testing achievements check...")
                    response = await client.post(f"{BASE_URL}/api/v1/achievements/{user_id}/check")
                    if response.status_code == 200:
                        achievements = response.json()
                        print(f"✅ New achievements unlocked: {achievements['count']}")
                        if achievements['new_achievements']:
                            for ach in achievements['new_achievements']:
                                print(f"   🏆 {ach['name']}: {ach['description']}")
                    else:
                        print(f"❌ Achievements check failed: {response.status_code}")
                        
                    # Test user achievements
                    print("\n7. Testing user achievements...")
                    response = await client.get(f"{BASE_URL}/api/v1/achievements/{user_id}")
                    if response.status_code == 200:
                        user_achievements = response.json()
                        unlocked = user_achievements['achievements']['unlocked']
                        available = user_achievements['achievements']['available']
                        total_points = user_achievements['achievements']['total_points']
                        print(f"✅ Achievements - Unlocked: {len(unlocked)}, Available: {len(available)}, Points: {total_points}")
                    else:
                        print(f"❌ User achievements failed: {response.status_code}")
                        
                else:
                    print(f"❌ Water logging failed: {response.status_code} - {response.text}")
            else:
                print(f"❌ User registration failed: {response.status_code} - {response.text}")
        except Exception as e:
            print(f"❌ User registration failed: {e}")
        
        # Test all achievements endpoint
        print("\n8. Testing all achievements...")
        try:
            response = await client.get(f"{BASE_URL}/api/v1/achievements/")
            if response.status_code == 200:
                all_achievements = response.json()
                print(f"✅ Total achievements available: {len(all_achievements['achievements'])}")
                for ach in all_achievements['achievements'][:3]:  # Show first 3
                    print(f"   {ach['icon']} {ach['name']} ({ach['rarity']}) - {ach['points']} points")
            else:
                print(f"❌ All achievements failed: {response.status_code}")
        except Exception as e:
            print(f"❌ All achievements failed: {e}")
        
        print("\n🎉 API testing completed!")


if __name__ == "__main__":
    print("Make sure the API server is running on http://localhost:8000")
    print("Start it with: python run.py")
    print()
    asyncio.run(test_api())
