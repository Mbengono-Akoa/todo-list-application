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

# Environment Variables
Create a `.env` file in the root of the `Backend` folder and add the following:
    MONGO_URI=mongodb+srv://admin:admin@cluster0.xy7evod.mongodb.net/TodoList?appName=Cluster0
    PORT=4000
    TOKEN_SECRET=newuserrestapi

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

# Running the Project Locally with Docker
1. Make sure Docker is installed :
    - Install Docker Desktop: https://www.docker.com/products/docker-desktop/
2. Build and Start the Containers
    - At the root folder (where docker-compose.yml is located), run the command in terminal : docker compose up --build

This will:
    - Build the backend image
    - Build the frontend image (Angular → Nginx)
    - Start both containers
    - Attach logs to the console

3. Access the Application
    - Frontend (Angular built into Nginx): http://localhost:4200
    - Backend (Node API): http://localhost:4000/api

MongoDB is online (Atlas), so nothing else to install.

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


# Deploying the Application on Google Cloud Platform (GCP)
1. Create a Project on GCP
    - Go to https://console.cloud.google.com/

2. Install the Google Cloud CLI
    - https://docs.cloud.google.com/sdk/docs/install-sdk?hl=fr
    - Login
    - Set the project

3. Push your Docker images to Artifact Registry
    - Backend : From the Backend folder, run this : 
        - gcloud builds submit --tag \
        - europe-west1-docker.pkg.dev/YOUR_PROJECT_ID/todo-repo/backend
    - Frontend : Fom the Frontend folder, run :
        - gcloud builds submit --tag \
        - europe-west1-docker.pkg.dev/YOUR_PROJECT_ID/todo-repo/frontend

4. Deploy the Backend to Cloud Run : 
  - gcloud run deploy todo-backend \
  - image europe-west1-docker.pkg.dev/YOUR_PROJECT_ID/todo-repo/backend \
  - platform managed \
  - region europe-west1 \
  - allow-unauthenticated \
  - set-env-vars MONGO_URI="your online mongo url",TOKEN_SECRET="your secret"

You will be given a public URL like : https://todo-backend-xxxx-a.run.app

5. Deploy the Frontend to Cloud Run :
    - First, set the API base URL in Angular’s environment file to the backend URL Cloud Run gave you.
    - Build Angular app with : npm run build
    - From Frontend folder, 
        - gcloud builds submit --tag \
        - europe-west1-docker.pkg.dev/YOUR_PROJECT_ID/todo-repo/frontend
    - Deploy :
        - gcloud run deploy todo-frontend \
        - image europe-west1-docker.pkg.dev/YOUR_PROJECT_ID/todo-repo/frontend \
        - platform managed \
        - region europe-west1 \
        - allow-unauthenticated
You will be given another public URL (the frontend URL).

-------------------------------------------------------------------------------------------------------------