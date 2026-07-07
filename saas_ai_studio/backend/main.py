import os
from pathlib import Path
import appdirs
import sys
import io

if sys.platform == 'win32':
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

# Patch AppData paths directly to fix Windows PermissionErrors with CrewAI
local_crewai_dir = Path(os.getcwd()) / ".crewai_data"
local_crewai_dir.mkdir(parents=True, exist_ok=True)
os.environ["LOCALAPPDATA"] = str(local_crewai_dir)

original_user_data_dir = appdirs.user_data_dir
def custom_user_data_dir(appname=None, appauthor=None, *args, **kwargs):
    if str(appauthor).lower() == "crewai" or str(appname).lower() == "crewai":
        return str(local_crewai_dir)
    return original_user_data_dir(appname, appauthor, *args, **kwargs)

appdirs.user_data_dir = custom_user_data_dir

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from core.crew_logic import process_movie_idea
from core.comfy_logic import generate_image

app = FastAPI(
    title="AI Movie Studio API",
    description="Backend engine for processing movie scripts and generating assets.",
    version="1.0.0"
)

# Allow React Frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class ScriptRequest(BaseModel):
    title: str = Field(..., example="Cyberpunk Detective")
    script_text: str = Field(..., description="The user's script or idea")

@app.get("/")
def read_root():
    return {"message": "AI Movie Studio Backend is running!"}

@app.post("/api/generate-script")
def generate_script(request: ScriptRequest):
    """
    Takes the raw script/idea, validates word count, and uses AI agents
    to break it down into scenes and shots.
    """
    # 1. Validation Gate (Word count check)
    word_count = len(request.script_text.split())
    if word_count > 2500:
        raise HTTPException(
            status_code=400, 
            detail=f"Script is too long ({word_count} words). Please keep it under 2,500 words to ensure high quality."
        )
    
    # 2. Execute Local CrewAI Agents
    print(f"Starting Local CrewAI on script: {request.title}")
    result = process_movie_idea(request.script_text)
    
    # 3. Generate Movie Poster using ComfyUI
    print(f"Generating movie poster for: {request.title}")
    poster_prompt = f"cinematic movie poster for a film called {request.title}, epic lighting, 8k resolution, highly detailed, professional cinematography"
    image_url = generate_image(poster_prompt)
    
    return {
        "status": "success",
        "word_count": word_count,
        "message": "Script processed securely by local AI.",
        "data": {
            "title": request.title,
            "crew_output": result,
            "movie_poster_url": image_url
        }
    }

# Run with: uvicorn main:app --reload
