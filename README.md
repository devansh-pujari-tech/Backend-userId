# Task Manager API

## Description

A REST API for managing tasks with authentication and caching.

## Features

- User registration
- Login with JWT
- Create tasks
- Update tasks
- Delete tasks
- Get all tasks
- Caching implemented
- Indexed database queries

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## API Endpoints

### Auth

POST /register  
POST /login

### Tasks

GET /tasks  
POST /tasks  
PATCH /tasks/:id  
DELETE /tasks/:id

## Environment Variables

PORT=5000  
MONGODB_URI=your_uri  
JWT_SECRET=your_secret

## Installation

```bash
git clone repo
npm install
npm start
```
