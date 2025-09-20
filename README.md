# Task Manager App

A functional task management application built using the MERN (MongoDB, Express, React, Node.js) stack. The app allows users to manage tasks with features like user authentication (JWT), task creation, task arrangement using drag-and-drop, and more.

## Features

- **User Authentication**: Secure login, registration, and logout using JWT (HttpOnly cookies) for protection.
- **Task Management**: Users can create, search, update, and delete tasks.
- **Drag-and-Drop**: Easily manage tasks between "To Do", "In Progress", and "Done" columns.
- **Protected Routes**: Only authenticated users can access protected pages, and already logged-in users cannot access login or signup pages.
- **Optimistic Updates**: React Query is used for server-side caching and optimistic UI updates.
- **Responsive UI**: Developed with React Beautiful DnD and customized UI components.

## Technologies Used

### Frontend:

- **React**
- **Redux Toolkit** for global state management
- **React Router** for routing
- **React Query** for handling server data and caching
- **React Hook Form** (with Zod validation)
- **React Beautiful DnD** for drag-and-drop interactions
- **Axios** for HTTP requests
- **React Toastify** for user notifications

### Backend:

- **Node.js**
- **Express.js** for the API
- **MongoDB** with **Mongoose** for the database
- **JWT** for user authentication
- **Bcrypt.js** for password hashing
- **Cookie-Parser** for handling JWT cookies

## Getting Started Locally

To get this project running on your local machine, follow these steps:

### Prerequisites

- **Node.js** (v18.x or later)
- **MongoDB** (local installation or MongoDB Atlas)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Deepakpatankar07/task_manager_app
   ```

2. Navigate into the project directory:
   ```bash
   cd task_manager_app
   ```

### Backend Setup

1. Navigate to the backend folder:

   ```bash
   cd backend
   ```

2. Install backend dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` folder and set the following environment variables:

   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=8080
   FRONTEND_BASE_URL=http://localhost:5173/
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

The backend server will start at `http://localhost:8080`.

### Frontend Setup

1. Navigate to the frontend folder:

   ```bash
   cd ../frontend
   ```

2. Install frontend dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the `frontend` folder and add the backend URL:

   ```env
   VITE_BACKEND_BASE_URL=http://localhost:8080
   ```

4. Start the frontend development server:
   ```bash
   npm start
   ```

The app will be running at `http://localhost:5173`.

## Testing Locally

Once both servers (backend and frontend) are running, you can test the application by navigating to `http://localhost:5173` in your browser.

