# Smart Campus Management & Student Services Platform

A full-stack campus management platform with:
- Next.js + TypeScript web dashboard
- Node.js + Express.js REST API
- MySQL database
- JWT authentication + role-based access control
- React Native/Expo mobile app
- Docker Compose for MySQL

## Requirements
- Node.js 20+
- Docker Desktop (recommended)
- npm

## 1. Start MySQL
```bash
docker compose up -d mysql
```

## 2. Start backend
```bash
cd backend
npm install
copy .env.example .env
npm run dev
```
Backend: http://localhost:5000

## 3. Start web
```bash
cd web
npm install
copy .env.local.example .env.local
npm run dev
```
Web: http://localhost:3000

## 4. Start mobile
```bash
cd mobile
npm install
npx expo start
```

## Demo accounts
After the first backend start, run:
```bash
npm run seed
```
Demo credentials:
- Admin: admin@campus.local / Admin@123
- Faculty: faculty@campus.local / Faculty@123
- Student: student@campus.local / Student@123

## API
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/dashboard
- GET /api/attendance
- POST /api/attendance
- GET /api/assignments
- POST /api/assignments
- GET /api/announcements
- POST /api/announcements
- GET /api/users
