# Todo Tracker App

A full-stack web application for managing daily tasks with priority levels (low, medium, high). Built with React.js, Node.js, Express.js, MongoDB, and Bootstrap.

## Features

### Admin Features
- Full CRUD access to tasks (Create, Read, Update, Delete)
- User management (Add/Remove users)
- View all tasks across the system
- Secure authentication with JWT
- Beautiful dashboard with statistics

### User Features
- View-only access to tasks
- Filter tasks by priority and status
- Search functionality
- Organized task board (Pending, In Progress, Completed)
- Secure authentication

## Tech Stack

**Frontend:**
- React.js
- Bootstrap 5
- React Router
- Axios
- React Toastify
- React Icons

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Project Structure

```
todo-tracker-app/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── tasks.js
│   ├── .env
│   ├── package.json
│   ├── server.js
│   └── seed.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Login.js
    │   │   ├── Login.css
    │   │   ├── AdminDashboard.js
    │   │   ├── UserDashboard.js
    │   │   └── Dashboard.css
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── utils/
    │   │   ├── api.js
    │   │   └── auth.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── .env
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Installation

1. **Install MongoDB** (if not already installed)
   ```bash
   # On Ubuntu/Debian
   sudo apt-get install mongodb

   # On macOS
   brew install mongodb-community

   # Or use MongoDB Atlas (cloud)
   ```

2. **Start MongoDB**
   ```bash
   sudo systemctl start mongod
   # OR
   sudo service mongod start
   ```

3. **Backend Setup**
   ```bash
   cd backend

   # Dependencies are already installed
   # If needed: npm install

   # Seed the database with initial data
   node seed.js
   ```

4. **Frontend Setup**
   ```bash
   cd ../frontend

   # Dependencies are already installed
   # If needed: npm install
   ```

### Running the Application

1. **Start the Backend Server** (in backend directory)
   ```bash
   cd backend
   npm start
   # OR for development with auto-reload
   npm run dev
   ```
   Backend will run on: http://localhost:5000

2. **Start the Frontend Server** (in frontend directory - open new terminal)
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on: http://localhost:3000

### Login Credentials

After running the seed script, you can login with:

**Admin Account:**
- Email: admin@test.com
- Password: admin123
- Access: Full CRUD operations on tasks, user management

**Regular User Account:**
- Email: user@test.com
- Password: user123
- Access: View-only access to tasks

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users (Admin only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/me` - Get current user profile

### Tasks
- `GET /api/tasks` - Get all tasks (filtered by user role)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create task (Admin only)
- `PUT /api/tasks/:id` - Update task (Admin only)
- `DELETE /api/tasks/:id` - Delete task (Admin only)

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todotracker
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## UI/UX Features

- Gradient backgrounds and smooth animations
- Glass-morphism effect on cards
- Responsive design with Bootstrap
- Color-coded priority badges (High: Red, Medium: Yellow, Low: Blue)
- Status indicators (Pending, In Progress, Completed)
- Hover effects and transitions
- Toast notifications for user feedback
- Kanban-style board for task organization

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes (frontend and backend)
- Role-based access control
- Input validation

## Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running: `sudo systemctl status mongod`
- Check MongoDB URI in backend/.env file

**Port Already in Use:**
- Backend: Change PORT in backend/.env
- Frontend: It will prompt you to use a different port

**Dependencies Issues:**
- Delete node_modules and package-lock.json
- Run `npm install` again

## Future Enhancements

- Task assignment to specific users
- Email notifications for due tasks
- Task comments and attachments
- Export tasks to CSV/PDF
- Dark mode toggle
- Task analytics and reporting

## License

MIT License

## Author

Built with modern web technologies and best practices.
