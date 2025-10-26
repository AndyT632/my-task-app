# Task Manager App

A modern, responsive task management application built with React and Node.js. Features real-time search, task creation/deletion, and comprehensive error handling.

![Task Manager Screenshot](https://via.placeholder.com/800x400/4f46e5/ffffff?text=Task+Manager+App)

## ✨ Features

- **Add Tasks**: Create tasks with titles and optional descriptions
- **Search & Filter**: Real-time search through tasks by title or description
- **Delete Tasks**: Remove completed or unwanted tasks
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Graceful handling of network failures
- **Accessibility**: Full keyboard navigation and screen reader support

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AndyT632/my-task-app.git
   cd my-task-app
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server** (in one terminal):
   ```bash
   cd backend
   npm start
   ```
   Backend will run on `http://localhost:3001`

2. **Start the frontend server** (in another terminal):
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on `http://localhost:3000`

3. **Open your browser** and navigate to `http://localhost:3000`

## 🧪 Testing

### Unit Tests
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

### End-to-End Tests
```bash
# Make sure both servers are running first
cd frontend
npm run cypress:run
```

## 📁 Project Structure

```
task-manager/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # Data models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utilities and data store
│   │   └── middleware/      # Express middleware
│   └── package.json
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   └── styles/          # CSS styles
│   ├── cypress/             # E2E tests
│   └── package.json
└── README.md
```

## 🛠️ Technology Stack

**Frontend:**
- React 18
- CSS3 with modern features
- Cypress for E2E testing
- Jest & React Testing Library for unit tests

**Backend:**
- Node.js & Express
- In-memory data storage
- Jest for testing
- RESTful API design

## 📖 API Documentation

### Endpoints

- `GET /api/tasks` - Get all tasks (supports `?search=query`)
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get a specific task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/tasks/stats` - Get task statistics
- `DELETE /api/tasks/clear` - Clear all tasks (testing only)

### Example API Usage

```javascript
// Create a task
fetch('/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'My Task',
    description: 'Task description'
  })
})

// Search tasks
fetch('/api/tasks?search=meeting')
```

## 🎨 Features in Detail

### Task Management
- Create tasks with required titles and optional descriptions
- View all tasks in a clean, organized list
- Delete tasks with a single click

### Search & Filter
- Real-time search as you type
- Search through both titles and descriptions
- Case-insensitive matching
- Clear search to view all tasks

### Error Handling
- Network failure detection and user-friendly messages
- Form validation with helpful error messages
- Graceful degradation when services are unavailable

### Accessibility
- Full keyboard navigation support
- Screen reader compatible
- Semantic HTML structure
- ARIA labels and roles

## 🚀 Deployment Options

### Option 1: Heroku (Free Tier Available)
1. Create a Heroku account
2. Install Heroku CLI
3. Deploy both frontend and backend as separate apps

### Option 2: Netlify + Railway
- Frontend on Netlify (free)
- Backend on Railway (free tier)

### Option 3: Vercel + PlanetScale
- Full-stack deployment on Vercel
- Database on PlanetScale (if you add persistence)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern web development best practices
- Comprehensive testing coverage
- Accessibility-first design approach
- Clean, maintainable code structure

---

**Happy task managing! 📝✨**