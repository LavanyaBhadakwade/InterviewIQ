# InterviewIQ – AI Interview Agent (MERN)

Full-stack interview preparation platform: uploads a resume (PDF), parses it,
generates personalized interview questions with GPT-4o-mini (via OpenRouter),
runs a Q&A flow, and scores each answer for confidence, communication, and
correctness. Auth is Google Sign-In via Firebase, exchanged for a JWT stored
in an HTTP-only cookie.

## Folder Structure

```
InterviewIQ/
├── backend/
│   ├── config/        # db.js, firebase.js
│   ├── controllers/   # authController, resumeController, interviewController
│   ├── middleware/     # authMiddleware (JWT cookie check), uploadMiddleware (multer)
│   ├── models/         # User.js, Interview.js
│   ├── routes/         # authRoutes, resumeRoutes, interviewRoutes
│   ├── utils/           # pdfParser.js, aiService.js (OpenRouter calls)
│   ├── uploads/         # temp storage for uploaded PDFs
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/axios.js         # axios instance, withCredentials: true
    │   ├── context/AuthContext.jsx
    │   ├── components/          # Navbar, ProtectedRoute
    │   ├── pages/                # Login, Dashboard, UploadResume, Interview, Feedback
    │   ├── firebase.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── .env.example
```

## Setup — Backend

1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in:
   - `MONGO_URI` — MongoDB Atlas connection string
   - `JWT_SECRET` — any long random string
   - `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` — from Firebase Console → Project Settings → Service Accounts → Generate new private key
   - `OPENROUTER_API_KEY` — from https://openrouter.ai/keys
4. `npm run dev` → runs on `http://localhost:5000`

## Setup — Frontend

1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your Firebase **web app** config (Firebase Console → Project Settings → General → Your apps → SDK setup and configuration)
4. `npm run dev` → runs on `http://localhost:5173`

## Firebase Setup (Google Auth)

1. Create a project at https://console.firebase.google.com
2. Authentication → Sign-in method → enable **Google**
3. Project Settings → General → add a **Web app** → copy the config into `frontend/.env`
4. Project Settings → Service Accounts → Generate new private key → copy `project_id`, `client_email`, `private_key` into `backend/.env`

## OpenRouter Setup

1. Sign up at https://openrouter.ai
2. Create an API key, add credit
3. Put it in `backend/.env` as `OPENROUTER_API_KEY`
4. Model used: `openai/gpt-4o-mini` (already set in `.env.example`)

## API Endpoints

| Method | Route                        | Description                              |
|--------|-------------------------------|-------------------------------------------|
| POST   | /api/auth/google              | Exchange Firebase idToken for JWT cookie  |
| GET    | /api/auth/me                  | Get current logged-in user                |
| POST   | /api/auth/logout               | Clear auth cookie                         |
| POST   | /api/resume/upload             | Upload + parse resume PDF                 |
| POST   | /api/interview/start           | Generate questions, create interview      |
| POST   | /api/interview/:id/answer      | Submit an answer, get AI evaluation       |
| GET    | /api/interview                 | List user's interviews                    |
| GET    | /api/interview/:id             | Get one interview with all Q&A + scores   |

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Tailwind CSS, Firebase Auth SDK
- **Backend:** Node.js, Express, MongoDB (Mongoose), Firebase Admin SDK, JWT, Multer, pdf-parse
- **AI:** GPT-4o-mini via OpenRouter API
