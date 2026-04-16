# Task Manager REST API

A secure RESTful API for managing personal tasks with JWT and Google OAuth authentication, robust error handling, and security best practices.

## Features
- User authentication (JWT & Google OAuth)
- Secure, private task management
- Input sanitization and security headers
- Rate limiting on login
- Centralized error handling

## Tech Stack
- Node.js, Express.js, MongoDB, Mongoose
- Passport.js (JWT & Google OAuth)
- Security: helmet, xss-clean, express-mongo-sanitize, express-rate-limit

## Getting Started
1. Clone the repo
2. Run `npm install`
3. Set up your `.env` file (see `.env.example`)
4. Run `npm start`

## Endpoints
- `POST /auth/signup` – Register
- `POST /auth/login` – Login (JWT)
- `GET /auth/google` – Google OAuth
- `POST /tasks` – Create task (auth required)
- `GET /tasks` – List user tasks (auth required)
- `DELETE /tasks/:id` – Delete user task (auth required)

## Security
- JWT stored in HTTP-only, secure cookie
- All input sanitized
- Rate limiting on login

## Error Handling
- Centralized error middleware
- Custom `AppError` class
- Async error wrapper utility

---
Replace placeholders in `.env.example` with your credentials.
