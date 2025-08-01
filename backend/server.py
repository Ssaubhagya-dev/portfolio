from fastapi import FastAPI, APIRouter, UploadFile, File, HTTPException, Form
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime
import shutil
import aiofiles

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create uploads directory
UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Serve static files directly from the main app
app.mount("/api/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

# Define Models
class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    role: str
    tools_used: List[str]
    summary: str
    process: str
    result: str
    standards: Optional[str] = None
    images: List[str] = []
    files: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ProjectCreate(BaseModel):
    title: str
    description: str
    role: str
    tools_used: List[str]
    summary: str
    process: str
    result: str
    standards: Optional[str] = None

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    role: Optional[str] = None
    tools_used: Optional[List[str]] = None
    summary: Optional[str] = None
    process: Optional[str] = None
    result: Optional[str] = None
    standards: Optional[str] = None

class Profile(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    tagline: str
    bio: str
    education: str
    specializations: List[str]
    photo: Optional[str] = None
    resume: Optional[str] = None
    email: str
    linkedin: str
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ProfileCreate(BaseModel):
    name: str
    tagline: str
    bio: str
    education: str
    specializations: List[str]
    email: str
    linkedin: str

class GUIProject(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    images: List[str] = []
    videos: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class GUIProjectCreate(BaseModel):
    title: str
    description: str

class GUIProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None

class FutureProject(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    status: str  # "Planning", "In Progress", "Testing", "Near Completion"
    expected_completion: Optional[str] = None
    technologies: List[str]
    goals: str
    challenges: Optional[str] = None
    progress_percentage: int = 0  # 0-100
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class FutureProjectCreate(BaseModel):
    title: str
    description: str
    status: str
    expected_completion: Optional[str] = None
    technologies: List[str]
    goals: str
    challenges: Optional[str] = None
    progress_percentage: int = 0

class FutureProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    expected_completion: Optional[str] = None
    technologies: Optional[List[str]] = None
    goals: Optional[str] = None
    challenges: Optional[str] = None
    progress_percentage: Optional[int] = None

class CodeSnippet(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    code: str
    language: str = "python"
    project_context: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class CodeSnippetCreate(BaseModel):
    title: str
    description: str
    code: str
    language: str = "python"
    project_context: Optional[str] = None

class CodeSnippetUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    code: Optional[str] = None
    language: Optional[str] = None
    project_context: Optional[str] = None

class Skill(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    category: str
    name: str
    proficiency: str  # "Beginner", "Intermediate", "Advanced", "Expert"

class SkillCreate(BaseModel):
    category: str
    name: str
    proficiency: str

# File upload helper
async def save_uploaded_file(file: UploadFile, subfolder: str = ""):
    file_id = str(uuid.uuid4())
    file_extension = file.filename.split('.')[-1] if '.' in file.filename else ''
    filename = f"{file_id}.{file_extension}" if file_extension else file_id
    
    file_path = UPLOAD_DIR / subfolder / filename
    file_path.parent.mkdir(parents=True, exist_ok=True)
    
    async with aiofiles.open(file_path, 'wb') as f:
        content = await file.read()
        await f.write(content)
    
    return f"/uploads/{subfolder}/{filename}" if subfolder else f"/uploads/{filename}"

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Design Portfolio API"}

# Profile routes
@api_router.post("/profile", response_model=Profile)
async def create_profile(profile: ProfileCreate):
    profile_dict = profile.dict()
    profile_obj = Profile(**profile_dict)
    await db.profile.delete_many({})  # Keep only one profile
    await db.profile.insert_one(profile_obj.dict())
    return profile_obj

@api_router.get("/profile", response_model=Profile)
async def get_profile():
    profile = await db.profile.find_one()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return Profile(**profile)

@api_router.put("/profile", response_model=Profile)
async def update_profile(profile: ProfileCreate):
    profile_dict = profile.dict()
    profile_dict['updated_at'] = datetime.utcnow()
    
    existing_profile = await db.profile.find_one()
    if existing_profile:
        profile_dict['id'] = existing_profile['id']
        await db.profile.replace_one({"id": existing_profile['id']}, profile_dict)
    else:
        profile_obj = Profile(**profile_dict)
        await db.profile.insert_one(profile_obj.dict())
    
    return Profile(**profile_dict)

@api_router.post("/profile/photo")
async def upload_profile_photo(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    file_url = await save_uploaded_file(file, "profile")
    
    # Update profile with photo
    profile = await db.profile.find_one()
    if profile:
        await db.profile.update_one(
            {"id": profile["id"]}, 
            {"$set": {"photo": file_url, "updated_at": datetime.utcnow()}}
        )
    
    return {"photo_url": file_url}

@api_router.post("/profile/resume")
async def upload_resume(file: UploadFile = File(...)):
    if not file.content_type == "application/pdf":
        raise HTTPException(status_code=400, detail="File must be a PDF")
    
    file_url = await save_uploaded_file(file, "resume")
    
    # Update profile with resume
    profile = await db.profile.find_one()
    if profile:
        await db.profile.update_one(
            {"id": profile["id"]}, 
            {"$set": {"resume": file_url, "updated_at": datetime.utcnow()}}
        )
    
    return {"resume_url": file_url}

# Project routes
@api_router.post("/projects", response_model=Project)
async def create_project(project: ProjectCreate):
    project_dict = project.dict()
    project_obj = Project(**project_dict)
    await db.projects.insert_one(project_obj.dict())
    return project_obj

@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    projects = await db.projects.find().sort("created_at", -1).to_list(100)
    return [Project(**project) for project in projects]

@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    project = await db.projects.find_one({"id": project_id})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return Project(**project)

@api_router.put("/projects/{project_id}", response_model=Project)
async def update_project(project_id: str, project: ProjectUpdate):
    existing_project = await db.projects.find_one({"id": project_id})
    if not existing_project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    update_dict = {k: v for k, v in project.dict().items() if v is not None}
    update_dict['updated_at'] = datetime.utcnow()
    
    await db.projects.update_one({"id": project_id}, {"$set": update_dict})
    updated_project = await db.projects.find_one({"id": project_id})
    return Project(**updated_project)

@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str):
    result = await db.projects.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted"}

@api_router.post("/projects/{project_id}/images")
async def upload_project_image(project_id: str, file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    project = await db.projects.find_one({"id": project_id})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    file_url = await save_uploaded_file(file, f"projects/{project_id}/images")
    
    # Add image to project
    await db.projects.update_one(
        {"id": project_id}, 
        {"$push": {"images": file_url}, "$set": {"updated_at": datetime.utcnow()}}
    )
    
    return {"image_url": file_url}

@api_router.post("/projects/{project_id}/files")
async def upload_project_file(project_id: str, file: UploadFile = File(...)):
    project = await db.projects.find_one({"id": project_id})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    file_url = await save_uploaded_file(file, f"projects/{project_id}/files")
    
    # Add file to project
    await db.projects.update_one(
        {"id": project_id}, 
        {"$push": {"files": file_url}, "$set": {"updated_at": datetime.utcnow()}}
    )
    
    return {"file_url": file_url}

# GUI Projects routes
@api_router.post("/gui-projects", response_model=GUIProject)
async def create_gui_project(project: GUIProjectCreate):
    project_dict = project.dict()
    project_obj = GUIProject(**project_dict)
    await db.gui_projects.insert_one(project_obj.dict())
    return project_obj

@api_router.get("/gui-projects", response_model=List[GUIProject])
async def get_gui_projects():
    projects = await db.gui_projects.find().sort("created_at", -1).to_list(100)
    return [GUIProject(**project) for project in projects]

@api_router.get("/gui-projects/{project_id}", response_model=GUIProject)
async def get_gui_project(project_id: str):
    project = await db.gui_projects.find_one({"id": project_id})
    if not project:
        raise HTTPException(status_code=404, detail="GUI project not found")
    return GUIProject(**project)

@api_router.put("/gui-projects/{project_id}", response_model=GUIProject)
async def update_gui_project(project_id: str, project: GUIProjectUpdate):
    existing_project = await db.gui_projects.find_one({"id": project_id})
    if not existing_project:
        raise HTTPException(status_code=404, detail="GUI project not found")
    
    update_dict = {k: v for k, v in project.dict().items() if v is not None}
    update_dict['updated_at'] = datetime.utcnow()
    
    await db.gui_projects.update_one({"id": project_id}, {"$set": update_dict})
    updated_project = await db.gui_projects.find_one({"id": project_id})
    return GUIProject(**updated_project)

@api_router.delete("/gui-projects/{project_id}")
async def delete_gui_project(project_id: str):
    result = await db.gui_projects.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="GUI project not found")
    return {"message": "GUI project deleted"}

@api_router.post("/gui-projects/{project_id}/images")
async def upload_gui_project_image(project_id: str, file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    project = await db.gui_projects.find_one({"id": project_id})
    if not project:
        raise HTTPException(status_code=404, detail="GUI project not found")
    
    file_url = await save_uploaded_file(file, f"gui-projects/{project_id}/images")
    
    # Add image to project
    await db.gui_projects.update_one(
        {"id": project_id}, 
        {"$push": {"images": file_url}, "$set": {"updated_at": datetime.utcnow()}}
    )
    
    return {"image_url": file_url}

@api_router.post("/gui-projects/{project_id}/videos")
async def upload_gui_project_video(project_id: str, file: UploadFile = File(...)):
    if not file.content_type.startswith("video/"):
        raise HTTPException(status_code=400, detail="File must be a video")
    
    project = await db.gui_projects.find_one({"id": project_id})
    if not project:
        raise HTTPException(status_code=404, detail="GUI project not found")
    
    file_url = await save_uploaded_file(file, f"gui-projects/{project_id}/videos")
    
    # Add video to project
    await db.gui_projects.update_one(
        {"id": project_id}, 
        {"$push": {"videos": file_url}, "$set": {"updated_at": datetime.utcnow()}}
    )
    
    return {"video_url": file_url}

# Future projects routes
@api_router.post("/future-projects", response_model=FutureProject)
async def create_future_project(project: FutureProjectCreate):
    project_dict = project.dict()
    project_obj = FutureProject(**project_dict)
    await db.future_projects.insert_one(project_obj.dict())
    return project_obj

@api_router.get("/future-projects", response_model=List[FutureProject])
async def get_future_projects():
    projects = await db.future_projects.find().sort("created_at", -1).to_list(100)
    return [FutureProject(**project) for project in projects]

@api_router.get("/future-projects/{project_id}", response_model=FutureProject)
async def get_future_project(project_id: str):
    project = await db.future_projects.find_one({"id": project_id})
    if not project:
        raise HTTPException(status_code=404, detail="Future project not found")
    return FutureProject(**project)

@api_router.put("/future-projects/{project_id}", response_model=FutureProject)
async def update_future_project(project_id: str, project: FutureProjectUpdate):
    existing_project = await db.future_projects.find_one({"id": project_id})
    if not existing_project:
        raise HTTPException(status_code=404, detail="Future project not found")
    
    update_dict = {k: v for k, v in project.dict().items() if v is not None}
    update_dict['updated_at'] = datetime.utcnow()
    
    await db.future_projects.update_one({"id": project_id}, {"$set": update_dict})
    updated_project = await db.future_projects.find_one({"id": project_id})
    return FutureProject(**updated_project)

@api_router.delete("/future-projects/{project_id}")
async def delete_future_project(project_id: str):
    result = await db.future_projects.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Future project not found")
    return {"message": "Future project deleted"}

# Code snippets routes
@api_router.post("/code-snippets", response_model=CodeSnippet)
async def create_code_snippet(snippet: CodeSnippetCreate):
    snippet_dict = snippet.dict()
    snippet_obj = CodeSnippet(**snippet_dict)
    await db.code_snippets.insert_one(snippet_obj.dict())
    return snippet_obj

@api_router.get("/code-snippets", response_model=List[CodeSnippet])
async def get_code_snippets():
    snippets = await db.code_snippets.find().sort("created_at", -1).to_list(100)
    return [CodeSnippet(**snippet) for snippet in snippets]

@api_router.get("/code-snippets/{snippet_id}", response_model=CodeSnippet)
async def get_code_snippet(snippet_id: str):
    snippet = await db.code_snippets.find_one({"id": snippet_id})
    if not snippet:
        raise HTTPException(status_code=404, detail="Code snippet not found")
    return CodeSnippet(**snippet)

@api_router.put("/code-snippets/{snippet_id}", response_model=CodeSnippet)
async def update_code_snippet(snippet_id: str, snippet: CodeSnippetUpdate):
    existing_snippet = await db.code_snippets.find_one({"id": snippet_id})
    if not existing_snippet:
        raise HTTPException(status_code=404, detail="Code snippet not found")
    
    update_dict = {k: v for k, v in snippet.dict().items() if v is not None}
    update_dict['updated_at'] = datetime.utcnow()
    
    await db.code_snippets.update_one({"id": snippet_id}, {"$set": update_dict})
    updated_snippet = await db.code_snippets.find_one({"id": snippet_id})
    return CodeSnippet(**updated_snippet)

@api_router.delete("/code-snippets/{snippet_id}")
async def delete_code_snippet(snippet_id: str):
    result = await db.code_snippets.delete_one({"id": snippet_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Code snippet not found")
    return {"message": "Code snippet deleted"}

# Skills routes
@api_router.post("/skills", response_model=Skill)
async def create_skill(skill: SkillCreate):
    skill_dict = skill.dict()
    skill_obj = Skill(**skill_dict)
    await db.skills.insert_one(skill_obj.dict())
    return skill_obj

@api_router.get("/skills", response_model=List[Skill])
async def get_skills():
    skills = await db.skills.find().to_list(100)
    return [Skill(**skill) for skill in skills]

@api_router.delete("/skills/{skill_id}")
async def delete_skill(skill_id: str):
    result = await db.skills.delete_one({"id": skill_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Skill not found")
    return {"message": "Skill deleted"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()