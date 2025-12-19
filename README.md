-------------------------------------------------------------------------------------------------------------

# Todo List Application

This is a full-stack Todo List application for managing tasks. It consists of a Backend (Node.js / Express / MongoDB) and a Frontend (Angular).

Note: The backend must be started before the frontend for the application to work properly.

-------------------------------------------------------------------------------------------------------------

# Prerequisites
Make sure the following are installed on your system:

- Node.js : version 24.11.1  
- Check : node --v (on your computer's terminal)

-------------------------------------------------------------------------------------------------------------

# Project Structure
todo-list-application/

  /Backend
  
  /Frontend
  
  README.md

-------------------------------------------------------------------------------------------------------------

# Starting Backend
cd todo-list-application/Backend
npm install
npm run dev

The server runs by default at http://localhost:4000

-------------------------------------------------------------------------------------------------------------

# Starting Frontend
cd todo-list-application/Frontend
npm install
npm start

The frontend runs by default at http://localhost:4200

-------------------------------------------------------------------------------------------------------------

# Features
The Todo List Application is a full-stack app with the following features:
1. User Authentication
    - Register: Users can create an account with name, email and password.
    - Login: Secure login using JWT (JSON Web Tokens).
    - Logout: Users can securely log out.
    - Password Security: User passwords are hashed before being stored in the database.
2. User-Specific Tasks
    - Tasks are tied to individual users, so each user only sees their own tasks.
    - Ensures data privacy between users.
3. Task Management(CRUD)
    - Add Task: Users can add a new task with a title, description, and priority.
    - Update Task: Users can edit the title, description, or priority of existing tasks.
    - Delete Task: Users can delete tasks they no longer need.
    - Mark Task Complete: Users can mark tasks as complete by checking the checkbox. Completed tasks are displayed with a strikethrough line.
4. Task Prioritization
    - Tasks can be assigned a priority level (low, medium, high), helping users manage important tasks first.
5. Responsive User Interface
    - The frontend is built with Angular and features a modern, responsive UI, ensuring usability on desktops, tablets, and mobile devices.
6. Secure API
    - Backend API endpoints are protected, requiring a valid JWT token to access user-specific tasks.

-------------------------------------------------------------------------------------------------------------