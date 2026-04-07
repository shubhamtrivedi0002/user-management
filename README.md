# User Management System

A full-stack web application for managing users with complete CRUD operations, built with **Next.js** (frontend) and **Express.js** (backend).

---

## Features

- **Full CRUD** — Create, Read, Update, and Delete users
- **Search** — Real-time search across name, email, and role (with 300ms debounce)
- **Pagination** — Server-side pagination (5 users per page)
- **Role Management** — Assign "Admin" or "User" roles.
- **Form Validation** — Client and server-side validation for all fields
- **Toast Notifications** — Auto-dismissing success/error messages
- **Responsive Design** — Mobile-friendly UI with Tailwind CSS
- **Loading States** — Animated spinners during data fetching

---

## Tech Stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Frontend   | Next.js 16, React 19, TypeScript    |
| Styling    | Tailwind CSS 4                      |
| Backend    | Express.js 5, TypeScript            |
| Database   | PostgreSQL                          |
| ORM        | Prisma 6                            |

---

## Project Structure

```
├── backend-user-management/          # Express API
│   ├── prisma/
│   │   └── schema.prisma            # Database schema
│   └── src/
│       ├── index.ts                  # Entry point & server config
│       ├── controllers/
│       │   └── user.controller.ts    # Route handlers & validation
│       ├── models/
│       │   └── user.model.ts         # Data access layer (Prisma)
│       ├── routes/
│       │   └── users.ts              # API route definitions
│       └── lib/
│           └── prisma.ts             # Prisma client instance
│
├── user-management-system/           # Next.js Frontend
│   ├── app/
│   │   ├── layout.tsx                # Root layout with Navbar
│   │   ├── page.tsx                  # Dashboard (user list)
│   │   ├── globals.css               # Global styles
│   │   └── users/
│   │       ├── add/page.tsx          # Create user page
│   │       └── edit/[id]/page.tsx    # Edit user page
│   ├── components/                   # Reusable UI components
│   │   ├── EmptyState.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── Navbar.tsx
│   │   ├── PageHeader.tsx
│   │   ├── Pagination.tsx
│   │   ├── RoleBadge.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Toast.tsx
│   │   ├── UserForm.tsx
│   │   └── UserTable.tsx
│   └── lib/
│       ├── api.ts                    # API client functions
│       └── types.ts                  # TypeScript interfaces
└── README.md
```
## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/shubhamtrivedi0002/user-management.git
cd user-management
```

### 2. Setup the Backend

```bash
cd backend-user-management
npm install
```

Create a `.env` file in the `backend-user-management/` directory:

> Replace `USER` and `PASSWORD` with your PostgreSQL credentials.

Push the database schema and generate the Prisma client:

```bash
npm run prisma:push
npm run prisma:generate
```

Start the backend server:

```bash
npm run dev
```

The API will be running at **http://localhost:5000**.

### 3. Setup the Frontend

Open a new terminal:

```bash
cd user-management-system
npm install
npm run dev
```

The frontend will be running at **http://localhost:3000**.

---

## API Endpoints

| Method   | Endpoint          | Description              |
| -------- | ----------------- | ------------------------ |
|    |    |           |
| `GET`    | `/api/users`      | Get all users (paginated)|
| `GET`    | `/api/users/:id`  | Get a single user        |
| `POST`   | `/api/users`      | Create a new user        |
| `PUT`    | `/api/users/:id`  | Update a user            |
| `DELETE` | `/api/users/:id`  | Delete a user            |

### Query Parameters (GET /api/users)

| Param    | Type   | Default | Description                     |
| -------- | ------ | ------- | ------------------------------- |
| `search` | string | —       | Search by name, email, or role  |
| `page`   | number | 1       | Page number                     |
| `limit`  | number | 10      | Results per page (max 100)      |

### Request Body (POST & PUT)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Admin"
}
```

> `role` must be either `"Admin"` or `"User"`.

---

## Database Schema

```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  role      String
  createdAt DateTime @default(now()) @map("created_at")

  @@map("users")
}
```

---

## Scripts

### Backend (`backend-user-management/`)

| Command                  | Description                        |
| ------------------------ | ---------------------------------- |
| `npm run dev`            | Start dev server with hot reload   |
| `npm run build`          | Compile TypeScript to `dist/`      |
| `npm run start`          | Run compiled production build      |
| `npm run prisma:generate`| Generate Prisma client             |
| `npm run prisma:push`    | Push schema changes to database    |

### Frontend (`user-management-system/`)

| Command           | Description                |
| ----------------- | -------------------------- |
| `npm run dev`     | Start Next.js dev server   |
| `npm run build`   | Production build           |
| `npm run start`   | Run production build       |
| `npm run lint`    | Run ESLint                 |
