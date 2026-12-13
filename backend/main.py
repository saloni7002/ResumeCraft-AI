
import os
import re

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
from pydantic import BaseModel, Field

load_dotenv()

app = FastAPI(
    title="ResumeCraft AI API",
    description="AI-powered Resume Bullet Point Improver",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://resumecraft-ai-frontend-a0kczyepo-saloni-c4da.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ImproveRequest(BaseModel):
    jobRole: str = Field(min_length=2, max_length=100)
    experienceLevel: str = Field(min_length=2, max_length=50)
    originalBullet: str = Field(min_length=5, max_length=2000)
    targetJobDescription: str = Field(
        default="",
        max_length=5000
    )


@app.get("/")
def home():
    return {
        "message": "Welcome to ResumeCraft AI API",
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "ResumeCraft AI"
    }


@app.post("/api/v1/improve")
def improve_resume(data: ImproveRequest):

    original = data.originalBullet.strip()

    if not original:
        raise HTTPException(
            status_code=400,
            detail="Please enter a resume bullet point."
        )

    api_key = os.getenv("GROQ_API_KEY")
    model = os.getenv(
        "GROQ_MODEL",
        "openai/gpt-oss-120b"
    )

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="Groq API key is not configured."
        )

    try:
        client = Groq(api_key=api_key)

        prompt = f"""
You are ResumeCraft AI, an expert resume-writing assistant.

Improve ONE resume bullet point.

CANDIDATE INFORMATION:
Job Role: {data.jobRole}
Experience Level: {data.experienceLevel}
Original Bullet: {original}

TARGET JOB DESCRIPTION:
{data.targetJobDescription or "Not provided"}

STRICT RULES:
1. Preserve the original meaning.
2. Start with a strong action verb where appropriate.
3. Use clear, professional resume language.
4. Keep the improved bullet concise.
5. Use relevant job description keywords naturally,
   but only when supported by the original bullet.
6. Never invent numbers, achievements, results,
   technologies, skills, or experience.
7. Do not claim a skill unless the original input
   supports that claim.
8. Return only the improved bullet point.
"""

        response = client.chat.completions.create(
            model=model,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You improve resume bullet points accurately. "
                        "Never fabricate candidate achievements "
                        "or skills."
                    )
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.3,
            max_tokens=300
        )

        improved = (
            response.choices[0].message.content or ""
        ).strip()

        if not improved:
            raise ValueError("Empty response from AI model.")

        # Detect professional action verbs
        
        action_verbs = re.findall(
            r"\b(?:Developed|Built|Created|Designed|"
            r"Implemented|Automated|Optimized|Analyzed|"
            r"Managed|Integrated|Improved|Collaborated|"
            r"Engineered)\b",
            improved,
            re.IGNORECASE
        )

        action_verbs = list(dict.fromkeys(
            verb.title() for verb in action_verbs
        ))


       
        
        
        # Extract relevant skills and keywords

        jd_text = data.targetJobDescription.lower()
        improved_text = improved.lower()

        jd_text = re.sub(r"\bjs\b", "javascript", jd_text)
        improved_text = re.sub(r"\bjs\b", "javascript", improved_text)

        keyword_phrases = [
            "problem solving",
            "responsive design",
            "web development",
            "api integration",
            "machine learning",
            "data analysis",
            "object oriented programming",
            "user interface",
            "frontend development",
            "backend development",
            "database management",
            "python",
            "javascript",
            "react",
            "html",
            "css",
            "sql",
            "java",
            "c++",
            "mongodb",
            "mysql",
            "fastapi",
            "django"
        ]

        detected_keywords = []

        for phrase in keyword_phrases:
            pattern = r"\b" + re.escape(phrase) + r"\b"

            if (
                re.search(pattern, jd_text)
                and re.search(pattern, improved_text)
            ):
                detected_keywords.append(
                    phrase.upper()
                    if phrase in {"html", "css", "sql", "api"}
                    else phrase.title()
                )

        detected_keywords = list(dict.fromkeys(detected_keywords))


        return {
            "originalBullet": original,
            "improvedBullet": improved,
            "jobRole": data.jobRole,
            "experienceLevel": data.experienceLevel,
            "actionVerbs": list(dict.fromkeys(action_verbs)),
            "detectedKeywords": detected_keywords,
            "hasTargetJd": bool(
                data.targetJobDescription.strip()
            ),
            "message": "Bullet point improved successfully."
        }

    except Exception as error:
        print("AI BACKEND ERROR:", repr(error))

        raise HTTPException(
            status_code=502,
            detail=(
                "AI service request failed. "
                "Please try again later."
            )
        )


        