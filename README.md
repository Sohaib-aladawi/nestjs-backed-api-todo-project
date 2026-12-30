# NestJS Todo API

A REST API for todos with user accounts and JWT login, built to practise NestJS.

## Features

- Register users and log in (`POST /auth/login`) with Passport local + JWT
- Protected todo routes: create, list, get, update, delete
- User CRUD
- MySQL with TypeORM

## Tech stack

NestJS 11 · TypeScript · TypeORM · MySQL · Passport · JWT

## Run it locally

```bash
npm install
# set your MySQL connection and JWT_SECRET as environment variables
npm run start:dev
```

## Endpoints

| Method | Route |
| --- | --- |
| POST | `/auth/login` |
| POST, GET | `/todos` |
| GET, PATCH, DELETE | `/todos/:id` |
| POST, GET | `/users` |
| GET, PATCH, DELETE | `/users/:id` |
