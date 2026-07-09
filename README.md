# Student Notes Manager

Student Notes Manager is a full-stack web application built to help students create, manage, search, and organize study notes efficiently.

## Features

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- User Profile
- Change Password
- Add Notes
- View Notes
- Edit Notes
- Delete Notes
- Search Notes
- Dynamic Category Filter
- Dashboard Statistics
- Recent Notes
- Responsive UI

## Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- Context API
- Lucide React

### Backend

- Python
- Flask
- Flask-JWT-Extended
- Flask-SQLAlchemy
- Flask-CORS
- MySQL

## Project Structure

StudentNotesManager/
- backend/
- frontend/
- README.md

## How to Run Project

### Backend

cd backend  
source venv/bin/activate  
python app.py  

Backend runs on:

http://127.0.0.1:5001

### Frontend

cd frontend  
npm install  
npm run dev  

Frontend runs on:

http://localhost:5173

## API Modules

### Authentication APIs

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile
- PUT /api/auth/change-password

### Notes APIs

- GET /api/notes
- POST /api/notes
- GET /api/notes/:id
- PUT /api/notes/:id
- DELETE /api/notes/:id
- GET /api/notes/search?q=keyword
- GET /api/notes/category?category=name
- GET /api/notes/categories
- GET /api/notes/dashboard

## Project Description

This project allows users to securely register and log in using JWT authentication. After login, users can create, view, update, delete, search, and filter their study notes. The dashboard displays live statistics such as total notes, total categories, and recent notes.

## Author

Yash Rajendra Patil
