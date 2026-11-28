# Saraha App – Backend Starter

A basic Saraha-style REST API using Node.js, Express, MongoDB/Mongoose and JWT Bearer authentication.

## Requirements
- Node.js
- MongoDB running locally, or a MongoDB connection string

## Setup
1. Open this folder in VS Code.
2. Run `npm install`.
3. Check `.env.development` and update values if needed.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Environment file
The app loads `.env.development` when `NODE_ENV=development`. The included values are local placeholders. Replace `JWT_SECRET` with a long random secret before using the app outside local development. Never commit real passwords, production secrets, or private API keys.

## API routes

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Public | Create account |
| POST | `/api/v1/auth/login` | Public | Login and receive JWT |
| GET | `/api/v1/auth/profile` | Bearer token | Get current user |
| POST | `/api/v1/messages/:recipientId` | Public | Send anonymous message |
| GET | `/api/v1/messages/inbox/my` | Bearer token | View own inbox |
| DELETE | `/api/v1/messages/:messageId` | Bearer token | Delete own message |

## Example requests

### Register
`POST /api/v1/auth/register`
```json
{ "name": "Ziad", "email": "ziad@example.com", "password": "12345678" }
```

### Login
`POST /api/v1/auth/login`
```json
{ "email": "ziad@example.com", "password": "12345678" }
```
Copy the returned `token`.

### Send a message
`POST /api/v1/messages/RECIPIENT_USER_ID`
```json
{ "content": "Hello, this is an anonymous message." }
```

### View inbox
`GET /api/v1/messages/inbox/my`
Header:
`Authorization: Bearer YOUR_TOKEN`

## Notes
- Passwords are hashed with bcrypt before saving.
- JWT tokens are signed with `JWT_SECRET` and expire according to `JWT_EXPIRES_IN`.
- The `protect` middleware verifies the Bearer token and attaches the authenticated user to `req.user`.
- This is a learning starter, not a production-ready deployment. Add rate limiting, stronger validation, HTTPS, and production secret management before deployment.
