# API Reference

Base URL: `http://localhost:5000/api`

## Authentication
### POST /auth/login
Body:
```json
{"email":"student@campus.local","password":"Student@123"}
```

Returns a JWT token.

Use:
`Authorization: Bearer <token>`

## Dashboard
`GET /dashboard`

## Attendance
`GET /attendance`
`POST /attendance` (faculty/admin)

## Assignments
`GET /assignments`
`POST /assignments` (faculty/admin)

## Announcements
`GET /announcements`
`POST /announcements` (faculty/admin)

## Users
`GET /users` (admin)
