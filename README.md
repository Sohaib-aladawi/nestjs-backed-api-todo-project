<img width="100%" alt="NestJS Todo API" src="https://capsule-render.vercel.app/api?type=waving&color=0:450a0a,50:e0234e,100:fb7185&height=200&section=header&text=NestJS%20Todo%20API&fontSize=46&fontColor=ffffff&fontAlignY=35&desc=REST%20API%20with%20JWT%20authentication&descSize=18&descAlignY=55&animation=fadeIn" />

<div align="center">

<img src="https://nestjs.com/img/logo-small.svg" width="90" alt="NestJS logo" />

<img alt="NestJS" src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" />
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img alt="TypeORM" src="https://img.shields.io/badge/TypeORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white" />
<img alt="MySQL" src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
<img alt="JWT" src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />

<p><i>A REST API for todos with user accounts and JWT login, built to practise NestJS.</i></p>

</div>

## ✨ Features

- 🔐 **Auth:** register users and log in with Passport (local strategy), get a **JWT**
- 🛡️ **Protected routes:** todos are behind a JWT guard
- ✅ **Todos:** create, list, get, update and delete
- 👤 **Users:** full CRUD
- 🗄️ **Database:** MySQL through TypeORM entities

## 🔄 Auth flow

```mermaid
sequenceDiagram
    participant C as Client
    participant A as /auth/login
    participant T as /todos
    C->>A: username + password
    A-->>C: JWT access token
    C->>T: request + Authorization: Bearer <token>
    T-->>C: your todos
```

## 🛠️ Tech stack

<p align="center">
  <img alt="Tech stack" src="https://skillicons.dev/icons?i=nestjs,ts,nodejs,mysql" />
</p>

## 🚀 Getting started

```bash
git clone https://github.com/Sohaib-aladawi/nestjs-backed-api-todo-project.git
cd nestjs-backed-api-todo-project
npm install
# set your MySQL connection and JWT_SECRET as environment variables
npm run start:dev
```

The API runs on **http://localhost:3000**.

## 🔌 Endpoints

| Method | Route | Auth |
| :-- | :-- | :-: |
| `POST` | `/auth/login` | ❌ |
| `POST` `GET` | `/todos` | 🔒 |
| `GET` `PATCH` `DELETE` | `/todos/:id` | 🔒 |
| `POST` `GET` | `/users` | ❌ |
| `GET` `PATCH` `DELETE` | `/users/:id` | ❌ |

## 📁 Project structure

```text
src/
├── auth/     login, JWT and local strategies, JWT guard
├── todos/    todo entity, DTOs, controller and service
├── users/    user entity, DTOs, controller and service
└── main.ts
```

## 👤 Author

<table>
  <tr>
    <td><img src="https://github.com/Sohaib-aladawi.png" width="80" alt="Sohaib Al-Adawi" /></td>
    <td>
      <b>Sohaib Al-Adawi</b><br />
      Full-stack web developer · Oman 🇴🇲<br />
      <a href="https://github.com/Sohaib-aladawi">GitHub</a> · <a href="https://linkedin.com/in/sohaib-aladawi">LinkedIn</a>
    </td>
  </tr>
</table>

<img width="100%" alt="" src="https://capsule-render.vercel.app/api?type=waving&color=0:fb7185,50:e0234e,100:450a0a&height=100&section=footer" />
