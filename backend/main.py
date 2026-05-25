import os
import json
import datetime
import sys
from typing import List, Optional
from fastapi import FastAPI, Request, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, EmailStr, Field

# Ensure subfolders can be loaded
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from chatbot import get_chatbot_response
from sqlalchemy.orm import Session
from services.db_service import init_db, get_db, save_profile_data, get_latest_profile
from services.linkedin_service import get_linkedin_login_url, exchange_auth_code_for_token, fetch_user_profile_data
from models.pydantic_schemas import LinkedInProfileIngest, ProfileResponse

app = FastAPI(title="Professional Portfolio API", version="1.0.0")

# Enable CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Set to specific domains in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Paths
import platform

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if platform.system() == "Windows":
    DB_DIR = os.path.join(BASE_DIR, "database")
else:
    DB_DIR = "/tmp"

MESSAGES_FILE = os.path.join(DB_DIR, "messages.json")
LOGS_FILE = os.path.join(DB_DIR, "traffic_logs.json")

# Ensure database directory exists
os.makedirs(DB_DIR, exist_ok=True)
init_db()

# Pydantic schemas
class ContactMessage(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=2, max_length=200)
    message: str = Field(..., min_length=10, max_length=2000)

class TrafficLog(BaseModel):
    path: str
    referrer: Optional[str] = None
    user_agent: Optional[str] = None
    screen_size: Optional[str] = None

class ChatRequest(BaseModel):
    message: str

# Endpoints
@app.post("/api/contact")
async def save_contact_message(msg: ContactMessage):
    """
    Saves a contact message to a local JSON file.
    """
    message_dict = msg.model_dump()
    message_dict["timestamp"] = datetime.datetime.utcnow().isoformat()
    
    # Read existing messages
    messages = []
    if os.path.exists(MESSAGES_FILE):
        try:
            with open(MESSAGES_FILE, "r", encoding="utf-8") as f:
                content = f.read().strip()
                if content:
                    messages = json.loads(content)
        except Exception as e:
            print(f"Error reading messages file: {e}")
            
    messages.append(message_dict)
    
    # Write back
    try:
        with open(MESSAGES_FILE, "w", encoding="utf-8") as f:
            json.dump(messages, f, indent=2, ensure_ascii=False)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database write error: {e}")
        
    return {"status": "success", "message": "Message saved successfully."}

@app.get("/api/contact/logs")
async def get_contact_messages():
    """
    Retrieves all contact messages from the local JSON file.
    """
    if os.path.exists(MESSAGES_FILE):
        try:
            with open(MESSAGES_FILE, "r", encoding="utf-8") as f:
                content = f.read().strip()
                if content:
                    return json.loads(content)
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error reading messages: {e}")
    return []

@app.post("/api/logs")
async def track_traffic(log: TrafficLog, request: Request):
    """
    Logs visitor traffic data to a local JSON file for analytics.
    """
    log_dict = log.model_dump()
    log_dict["ip"] = request.client.host if request.client else "unknown"
    log_dict["timestamp"] = datetime.datetime.utcnow().isoformat()
    
    logs = []
    if os.path.exists(LOGS_FILE):
        try:
            with open(LOGS_FILE, "r", encoding="utf-8") as f:
                content = f.read().strip()
                if content:
                    logs = json.loads(content)
        except Exception as e:
            print(f"Error reading logs file: {e}")
            
    logs.append(log_dict)
    
    try:
        with open(LOGS_FILE, "w", encoding="utf-8") as f:
            json.dump(logs, f, indent=2, ensure_ascii=False)
    except Exception as e:
        # Silently fail or log to stderr to avoid disrupting user experience
        print(f"Failed to write traffic logs: {e}")
        
    return {"status": "logged"}

@app.get("/api/logs/view")
async def get_traffic_logs():
    """
    Retrieves all traffic logs from the local JSON file.
    """
    if os.path.exists(LOGS_FILE):
        try:
            with open(LOGS_FILE, "r", encoding="utf-8") as f:
                content = f.read().strip()
                if content:
                    return json.loads(content)
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error reading logs: {e}")
    return []

@app.post("/api/chat")
async def chat_bot(chat_req: ChatRequest):
    """
    Receives a message and returns the chatbot's response with optional visual control actions.
    """
    response_text = await get_chatbot_response(chat_req.message)
    
    # Determine page control actions based on message intent
    action = None
    msg_lower = chat_req.message.lower()
    
    if any(k in msg_lower for k in ["theme", "dark mode", "light mode", "toggle style", "switch style", "change mode", "dark theme", "light theme"]):
        action = {"type": "toggle_theme"}
    elif any(k in msg_lower for k in ["scroll to project", "show project", "view project", "look at project", "show me project", "display project", "filter project", "projects"]):
        tag = None
        if "go" in msg_lower:
            tag = "Go"
        elif "python" in msg_lower:
            tag = "Python"
        elif "react" in msg_lower:
            tag = "React"
        elif "gcp" in msg_lower or "cloud" in msg_lower:
            tag = "GCP"
        elif "fastapi" in msg_lower:
            tag = "FastAPI"
        elif "docker" in msg_lower:
            tag = "Docker"
        elif "grpc" in msg_lower:
            tag = "gRPC"
        elif "redis" in msg_lower:
            tag = "Redis"
        elif "systems" in msg_lower:
            tag = "Systems"
        action = {"type": "scroll_to_projects", "tag": tag}
    elif any(k in msg_lower for k in ["scroll to activities", "show activities", "view activities", "activities section", "hackathon", "seminar", "volunteer", "social service"]):
        action = {"type": "scroll_to_activities"}
    elif any(k in msg_lower for k in ["scroll to blog", "read blog", "show blog", "blog section", "view blog", "posts"]):
        action = {"type": "scroll_to_blog"}
    elif any(k in msg_lower for k in ["scroll to contact", "contact form", "how to contact", "send message", "get in touch", "email you"]):
        action = {"type": "scroll_to_contact"}
    elif any(k in msg_lower for k in ["scroll to top", "go home", "scroll to home", "go to top"]):
        action = {"type": "scroll_to_home"}
        
    return {"response": response_text, "action": action}


# LinkedIn OAuth & Ingestion Routes
@app.get("/api/auth/linkedin/login")
async def linkedin_login():
    """
    Redirects the user to LinkedIn's authorization page.
    """
    state = "security_state_string_random_value"
    login_url = get_linkedin_login_url(state)
    return {"auth_url": login_url}

@app.get("/api/auth/linkedin/callback")
async def linkedin_callback(code: str, state: Optional[str] = None, db: Session = Depends(get_db)):
    """
    OAuth 2.0 redirection handler. Exchanges code, retrieves profile, and upserts SQLite tables.
    """
    access_token = await exchange_auth_code_for_token(code)
    if not access_token:
        raise HTTPException(status_code=400, detail="Failed to retrieve access token from LinkedIn.")
        
    profile_raw = await fetch_user_profile_data(access_token)
    if not profile_raw:
        raise HTTPException(status_code=400, detail="Failed to fetch profile info from LinkedIn.")
        
    # Convert raw profile to schema (simulate OIDC basic profile mapping)
    ingest_data = LinkedInProfileIngest(
        linkedin_id=profile_raw.get("sub"),
        name=profile_raw.get("name"),
        email=profile_raw.get("email"),
        headline=profile_raw.get("headline", "Software Engineer"),
        bio=profile_raw.get("bio", "Ingested from LinkedIn OIDC profile."),
        avatar_url=profile_raw.get("picture"),
        experiences=[],
        educations=[],
        certifications=[],
        skills=[],
        honors=[]
    )
    
    profile = save_profile_data(db, ingest_data)
    return {
        "status": "success",
        "message": "LinkedIn OAuth login completed and base profile ingested.",
        "profile": {
            "name": profile.name,
            "email": profile.email,
            "linkedin_id": profile.linkedin_id
        }
    }

@app.post("/api/linkedin/ingest", response_model=ProfileResponse)
async def ingest_linkedin_data(profile_data: LinkedInProfileIngest, db: Session = Depends(get_db)):
    """
    Ingests a full profile dataset containing experience, education, certifications, skills, and honors.
    """
    try:
        profile = save_profile_data(db, profile_data)
        return profile
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database ingestion error: {e}")

@app.get("/api/linkedin/profile", response_model=ProfileResponse)
async def get_linkedin_profile(db: Session = Depends(get_db)):
    """
    Retrieves the latest ingested LinkedIn profile from the SQLite database.
    """
    profile = get_latest_profile(db)
    if not profile:
        raise HTTPException(status_code=404, detail="No profile datasets found in database.")
    return profile

# Serving the static React app in production
static_dir = os.path.join(BASE_DIR, "static")
if os.path.exists(static_dir):
    app.mount("/assets", StaticFiles(directory=os.path.join(static_dir, "assets")), name="assets")
    
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        # Prevent catching API routes
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="API endpoint not found")
        
        # Serve specific file if it exists in static/
        file_path = os.path.join(static_dir, full_path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
            
        # Fallback to index.html for SPA routing
        return FileResponse(os.path.join(static_dir, "index.html"))
else:
    @app.get("/")
    async def root_fallback():
        return {"message": "API backend running. Serve frontend separately in dev mode."}
