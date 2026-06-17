# MERN Todo Application

This is a simple Todo application built using the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- Add, view, update, and delete todo items.
- Responsive user interface.

## Technologies Used

- **Frontend**: React.js, HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB

## Setup and Installation

### Prerequisites

- Node.js (LTS version recommended)
- MongoDB installed and running

### Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` directory and add your MongoDB URI:
    ```
    MONGO_URI=your_mongodb_connection_string
    PORT=5000
    ```
4.  Start the backend server:
    ```bash
    npm start
    ```

### Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the frontend development server:
    ```bash
    npm start
    ```

## API Endpoints

- `GET /api/todos`: Get all todo items
- `POST /api/todos`: Create a new todo item
- `PUT /api/todos/:id`: Update a todo item
- `DELETE /api/todos/:id`: Delete a todo item

## Project Structure

```
mern-todo-app/
├── backend/
│   ├── node_modules/
│   ├── src/
│   │   ├── models/
│   │   │   └── Todo.js
│   │   ├── routes/
│   │   │   └── todoRoutes.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoItem.js
│   │   │   └── TodoList.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── package-lock.json
└── README.md
```


*Last automated update: 2026-06-17 03:16:49*

*Last automated update: 2026-06-17 03:17:16*

*Last automated update: 2026-06-17 03:32:24*

*Last automated update: 2026-06-17 03:33:15*