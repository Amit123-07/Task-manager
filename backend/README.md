# Backend API - Task Manager

Express.js backend server for the Task Management Application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
```

3. Start the server:
```bash
npm start
# Or for development:
npm run dev
```

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Task Model

```javascript
{
  title: String (required),
  description: String (optional),
  status: String (enum: 'pending', 'in-progress', 'completed'),
  createdAt: Date,
  updatedAt: Date
}
```
