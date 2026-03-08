## Project Status

**This project is currently under development and not fully functional.**

### Known Issues
- YouTube summarization is broken due to YouTube API changes. The youtubei.js library fails to extract video info and transcripts.
- Hugging Face embedding/chat features return authentication errors. The API token needs proper permissions or updating.
- Some features may not work until these issues are resolved.

### Planned Fixes
- Switch to the official YouTube Data API v3 for video info and captions (requires Google API key).
- Update Hugging Face API token in `.env` with proper permissions.
- Improve error handling and add more tests.

### How You Can Help
- Fork the repo and submit pull requests for bug fixes or improvements.
- Help refactor video summarization to use the official YouTube API.
- Help improve Hugging Face integration and error handling.


# Quicktube

Quicktube is a full-stack web application that provides video summarization and chat features using AI. It consists of a Node.js/Express backend and a React/Vite frontend.

## Features
- User authentication (signup/login)
- Video upload and summarization
- AI-powered chat bot
- PostgreSQL database integration
- Modern UI with React

## Project Structure
```
backend/
	package.json
	server.js
	config/
		db.js
	controllers/
		authController.js
		chatController.js
		videoController.js
	middleware/
		authMiddleware.js
	migrations/
		init.sql
	routes/
		authRoutes.js
		chatRoutes.js
		videoRoutes.js
	utils/
		hfClient.js
frontend/
	package.json
	vite.config.js
	public/
	src/
		App.jsx
		index.css
		main.jsx
		assets/
		components/
			ChatBot.jsx
			Navbar.jsx
			VideoSummaryCard.jsx
		pages/
			Chat.jsx
			Home.jsx
			Landing.jsx
			Login.jsx
			Signup.jsx
			VideoSummary.jsx
		services/
			api.js
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- PostgreSQL

### Backend Setup
1. Navigate to `backend/`:
	 ```sh
	 cd backend
	 ```
2. Install dependencies:
	 ```sh
	 npm install
	 ```
3. Create a `.env` file with your database credentials:
	 ```env
	 DB_HOST=localhost
	 DB_PORT=5432
	 DB_USER=postgres
	 DB_PASSWORD=your_password
	 DB_NAME=quicktube
	 ```
4. Run database migrations (if needed):
	 ```sh
	 psql -U postgres -d quicktube -f migrations/init.sql
	 ```
5. Start the backend server:
	 ```sh
	 node server.js
	 ```

### Frontend Setup
1. Navigate to `frontend/`:
	 ```sh
	 cd frontend
	 ```
2. Install dependencies:
	 ```sh
	 npm install
	 ```
3. Start the frontend development server:
	 ```sh
	 npm run dev
	 ```

### Access the App
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:3000](http://localhost:3000) (or as configured)

## Environment Variables
Backend uses a `.env` file for database and other secrets. Example:
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=quicktube
```
