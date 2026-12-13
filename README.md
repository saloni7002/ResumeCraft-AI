# ResumeCraft AI – AI-Powered Resume Bullet Point Improver
## Live Demo

[Open ResumeCraft AI](https://resume-craft-ai-rho.vercel.app/)

ResumeCraft AI is an AI-powered web application that helps users improve their resume bullet points and make them more professional, clear, and recruiter-friendly.

The application uses Groq AI to generate improved resume bullet points based on the user's job role, experience level, original resume bullet point, and optional target job description.

## Features

- **AI Bullet Point Improvement:** Converts basic resume statements into professional bullet points.
- **Job Role Personalization:** Generates suggestions according to the target job role.
- **Experience Level Selection:** Supports different experience levels.
- **Action Verb Detection:** Identifies professional action verbs in improved bullet points.
- **Keyword Detection:** Highlights relevant skills and keywords.
- **Before & After Comparison:** Displays the original and improved bullet points side by side.
- **Copy Result:** Allows users to copy the improved bullet point.
- **Load Sample:** Provides sample input for quick testing.
- **Reset:** Clears the form and results.
- **Form Validation:** Displays messages when required fields are missing.
- **Responsive UI:** Supports desktop, tablet, and mobile layouts.

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript
- Lucide React Icons

### Backend
- Python
- FastAPI
- Pydantic
- Uvicorn

### AI Integration
- Groq API

## Project Structure

```text
ResumeCraft-AI/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/saloni7002/ResumeCraft-AI.git
cd ResumeCraft-AI
```

### 2. Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder and add your Groq API key using the environment variable name expected by `main.py`.

```env
GROQ_API_KEY=your_groq_api_key
```

Keep your API key private. Never upload the `.env` file to GitHub.

### 4. Run the Backend

From the backend folder, run:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173/
```

## API Endpoint

**POST** `/api/v1/improve`

This endpoint accepts resume details and returns an AI-improved bullet point with relevant analysis.

## How It Works

1. Enter the target job role.
2. Select your experience level.
3. Enter your original resume bullet point.
4. Optionally provide the target job description.
5. Click **Improve My Bullet Point**.
6. View the improved bullet point and analysis.
7. Copy the generated result.

## Project Status

- Frontend successfully deployed on Vercel.
- Backend successfully deployed on Render.
- Groq AI integration working.
- API connection tested successfully.
- Main features tested successfully.

## Future Enhancements

- Resume PDF upload and analysis.
- Complete resume builder.
- ATS score analysis.
- Multiple professional resume templates.
- User authentication and saved resume history.

---

**ResumeCraft AI**  
*Build stronger resume bullet points with AI.*