# User Management App

A React application built with Vite, TypeScript, and Ant Design for managing users via API endpoints.

## Features

- View all users
- Add new user
- Edit existing user
- Delete user

## API Endpoints

- GET /api/users - Get all users
- GET /api/users/:id - Get user by ID
- POST /api/users - Create a new user
- PUT /api/users/:id - Update user
- DELETE /api/users/:id - Delete user

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Ensure the backend API is running on `http://localhost:3000`.

## Build

```
npm run build
```

## Usage

- Click "Add User" to create a new user.
- Click "Edit" to modify an existing user.
- Click "Delete" to remove a user (with confirmation).