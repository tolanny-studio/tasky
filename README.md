# Tasky – Full-Stack Task Management App

A full-stack task management application built with the MERN stack (MongoDB, Express.js, React, and Node.js). Tasky allows users to create, view, edit, complete, reopen, and delete tasks through a clean and responsive interface.

🔗 **Live Application:** [https://tasky-theta-seven.vercel.app/](https://tasky-theta-seven.vercel.app/)

🔗 **Backend API:** [https://tasky-api-vamb.onrender.com/tasks](https://tasky-api-vamb.onrender.com/tasks)

📦 **Repository:** [https://github.com/tolanny-studio/tasky](https://github.com/tolanny-studio/tasky)

## Features

- **Create Tasks:** Add new tasks to your task list.
- **View Tasks:** Retrieve and display saved tasks from MongoDB.
- **Edit Tasks:** Update existing task descriptions.
- **Complete Tasks:** Mark tasks as completed using checkboxes.
- **Reopen Tasks:** Uncheck completed tasks to mark them as pending.
- **Delete Tasks:** Remove tasks you no longer need.
- **Persistent Storage:** Task data is stored in MongoDB Atlas.
- **Responsive Interface:** A clean interface styled with Tailwind CSS.

## Tech Stack

### Frontend
- React 19
- TypeScript
- Tailwind CSS 4
- Axios
- Vite

### Backend
- Node.js
- Express.js 5
- TypeScript
- Mongoose
- CORS
- dotenv

### Database
- MongoDB Atlas

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting
- MongoDB Atlas – Database hosting

## Project Structure

```text
tasky/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── interface/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── package.json
│   └── .env
│
├── server/
│   ├── src/
│   │   ├── model/
│   │   └── app.ts
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

## Getting Started

Follow these steps to run Tasky locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/tolanny-studio/tasky.git

cd tasky
```

### 2. Set Up the Backend

Navigate into the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend development server:

```bash
npm run dev
```

The backend will be available at:

```text
http://localhost:3000
```

### 3. Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:3000/tasks
```

Start the frontend development server:

```bash
npm run dev
```

Vite will provide a local URL, usually:

```text
http://localhost:5173
```

### 4. Build for Production

From the client directory:

```bash
npm run build
```

This generates the production build inside the `dist` directory.

## API Endpoints

The backend exposes the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| POST | `/tasks` | Create a new task |
| PATCH | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task |

### Task Data Structure

Each task follows this structure:

```json
{
  "_id": "mongodb_document_id",
  "task": "Learn full-stack development",
  "completed": false
}
```

## Environment Variables

The application uses environment variables to manage configuration and sensitive information.

**Backend (`server/.env`)**

| Variable | Description |
|---|---|
| `PORT` | Local backend server port |
| `MONGODB_URI` | MongoDB connection string |

**Frontend (`client/.env`)**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API endpoint |

Never commit `.env` files or expose database credentials in your source code.

## Deployment

Tasky is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The frontend communicates with the deployed Express API, which handles requests and persists task data in MongoDB Atlas.

## What I Learned

Building Tasky provided practical experience with:

- Developing a full-stack application using the MERN stack.
- Building RESTful APIs with Express.js and TypeScript.
- Connecting MongoDB Atlas using Mongoose.
- Implementing CRUD operations.
- Managing frontend state and API requests with React and Axios.
- Handling CORS and environment variables.
- Deploying a frontend and backend independently.
- Troubleshooting production deployment issues.

## Future Improvements

- User authentication and authorization.
- Individual task management for registered users.
- Task priorities and deadlines.
- Search and filtering.
- Improved testing and error handling.

## Author

**Lawal Taoheed Tolani**

Aspiring AI Engineer and Full-Stack Developer.

- GitHub: [@tolanny-studio](https://github.com/tolanny-studio)
- Email: hellotolannystudio@gmail.com

---

Built with curiosity, consistency, and a passion for learning.

**Always learning. Always building. Always improving.** 🚀