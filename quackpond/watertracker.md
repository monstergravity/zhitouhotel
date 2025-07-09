quackpond app 是一款通过鸭子喝水激励user养成喝水习惯，每天实现喝水目标的app。
前端使用flutter

## 后端
推荐方案：
功能	推荐技术栈
API 服务	FastAPI (Python) → 快速构建 RESTful API，配合异步任务也方便
数据库	MongoDB → 记录每天的打卡/喝水记录（NoSQL 适合可扩展的用户行为日志）
用户登录	匿名 UUID + 后续绑定（邮箱/手机号/Apple/Google 登录）
推送	Firebase Cloud Messaging（FCM）+ Apple Push Notification Service（APNS）
成就系统	在 MongoDB 中维护用户状态 + 阶段性奖励，可用 Redis 缓存排行榜
实时邀请/好友	可选 Firebase Realtime DB 或单独建一个好友表

##MVP 功能列表

功能模块	功能点
🟢 喝水记录	单次打卡（容量自定义）
🟢 进度追踪	今日目标 / 已完成 / 剩余
🟢 动画反馈	不同喝水状态对应鸭子动画
🟢 成就系统	连续打卡，阶段奖励（每日、周、月）
🟢 推送	喝水提醒
🟢 匿名使用	无需登录也可记录（UUID）
🟢 登录绑定	邮箱 / 手机 / Apple ID
🟢 好友邀请	可生成动态邀请链接
🟢 排行榜	周榜 / 月榜

## 3️⃣ 后端 MongoDB 数据结构（示例）

{
  "user": {
    "_id": "ObjectId",
    "uuid": "xxx-xxx-xxx",
    "email": "abc@xxx.com",
    "nickname": "Quacky",
    "goal": 2000,
    "cupSize": 250,
    "avatar": "url",
    "friends": ["uuid1", "uuid2"],
    "achievements": [
      {
        "name": "7-Day Streak",
        "unlockedAt": "2025-07-05"
      }
    ],
    "createdAt": "2025-07-05",
    "updatedAt": "2025-07-05"
  },

  "drink_log": {
    "_id": "ObjectId",
    "userId": "ObjectId",
    "date": "2025-07-05",
    "logs": [
      {
        "amount": 250,
        "time": "10:30"
      },
      {
        "amount": 300,
        "time": "12:15"
      }
    ],
    "totalToday": 550
  }
}

## 后端路由示例

路由	作用
POST /log	新增一次喝水
GET /progress	查询今日进度
GET /achievements	查询成就
POST /invite	生成邀请链接
GET /leaderboard	获取排行榜
POST /register	注册/绑定
POST /login	登录

## App 主页
[ AppBar: Logo + 鸭子名字 ]
[ Progress Circle: 今日已喝水量 / 目标量 ]
[ 中心区域: 大鸭子动画 Lottie 组件 ]
[ CTA 按钮: +250ml（可自定义） ]
[ 次按钮: 编辑目标 & 杯子大小 ]
[ 今日记录: 小列表展示每次喝水时间和毫升 ]
·
###🏅 2️⃣ 成就页
[ 顶部 Tab: 已解锁 | 未解锁 ]
[ 成就格子卡片: 图标 + 名称 + 简短描述 ]
[ 点击成就: 弹出详细信息 & 动画 ]

✅ 🎨 建议配色与风格

背景：淡蓝色 / 浅白
主色：鸭子黄 + 清水蓝
按钮：圆角、大按钮，带水滴元素
动效：使用 Lottie（鸭子喝水、开心、徽章闪光）
字体：活泼圆润（如 Poppins / SF Rounded）

✅ 🔗 交互 Flow

点击 +250ml ➜ 鸭子喝水动画 + 水滴飞入进度环
达成目标 ➜ 弹窗「开心鸭！」 + 成就动画
连续打卡 ➜ 成就页自动解锁动画
邀请好友 ➜ 生成分享链接（可嵌带头像 & 鸭子形象）