import os
import platform
from typing import Optional
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session
from models.db_models import Base, Profile, Experience, Education, Certification, Skill, Honor
from models.pydantic_schemas import LinkedInProfileIngest

if platform.system() == "Windows":
    DATABASE_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "database")
else:
    DATABASE_DIR = "/tmp"

os.makedirs(DATABASE_DIR, exist_ok=True)
DATABASE_URL = f"sqlite:///{os.path.join(DATABASE_DIR, 'linkedin.db')}"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
db_session = scoped_session(SessionLocal)

def init_db():
    """
    Initializes database tables and seeds default profile from knowledge_base.json if empty.
    """
    Base.metadata.create_all(bind=engine)
    
    # Auto-seed if database is empty
    db = SessionLocal()
    try:
        if db.query(Profile).count() == 0:
            import json
            kb_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "knowledge_base.json")
            if os.path.exists(kb_path):
                with open(kb_path, "r", encoding="utf-8") as f:
                    kb_data = json.load(f)
                
                from models.pydantic_schemas import ExperienceSchema, SkillSchema
                
                # Map experiences
                exps = []
                for exp in kb_data.get("experience", []):
                    parts = exp.get("period", "2023 - Present").split("-")
                    start_date = parts[0].strip()
                    end_date = parts[1].strip() if len(parts) > 1 else None
                    exps.append(ExperienceSchema(
                        company=exp.get("company"),
                        role=exp.get("role"),
                        start_date=start_date,
                        end_date=end_date,
                        description=exp.get("description"),
                        location="Remote"
                    ))
                
                # Map skills
                skills = []
                for cat, list_str in kb_data.get("skills", {}).items():
                    for sk in list_str:
                        skills.append(SkillSchema(name=sk, category=cat.capitalize()))
                
                ingest_data = LinkedInProfileIngest(
                    linkedin_id="li_laxmi_prasad_mishra",
                    name=kb_data.get("name"),
                    email=kb_data.get("email"),
                    headline=kb_data.get("title"),
                    bio=kb_data.get("bio"),
                    avatar_url="https://avatars.githubusercontent.com/u/180849512?v=4",
                    experiences=exps,
                    educations=[],
                    certifications=[],
                    skills=skills,
                    honors=[]
                )
                
                save_profile_data(db, ingest_data)
                print("Database auto-seeded with Laxmi Prasad Mishra's profile and experience from knowledge_base.json.")
    except Exception as e:
        print(f"Error seeding database on startup: {e}")
    finally:
        db.close()

def get_db():
    """
    FastAPI dependency that provides a thread-safe db session.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def save_profile_data(db, data: LinkedInProfileIngest) -> Profile:
    """
    Upserts LinkedIn profile and related collections inside a transaction.
    """
    # Check if a profile with the same name already exists to overwrite it
    existing_profile = db.query(Profile).filter(Profile.name == data.name).first()
    if existing_profile:
        # Cascade delete previous tables
        db.delete(existing_profile)
        db.commit()
    
    # Initialize new profile
    profile = Profile(
        linkedin_id=data.linkedin_id,
        name=data.name,
        email=data.email,
        headline=data.headline,
        bio=data.bio,
        avatar_url=data.avatar_url
    )
    
    # Add experiences
    for exp in data.experiences:
        profile.experiences.append(Experience(
            company=exp.company,
            role=exp.role,
            location=exp.location,
            start_date=exp.start_date,
            end_date=exp.end_date,
            description=exp.description
        ))
        
    # Add educations
    for edu in data.educations:
        profile.educations.append(Education(
            school=edu.school,
            degree=edu.degree,
            field_of_study=edu.field_of_study,
            start_date=edu.start_date,
            end_date=edu.end_date
        ))
        
    # Add certifications
    for cert in data.certifications:
        profile.certifications.append(Certification(
            name=cert.name,
            issuing_organization=cert.issuing_organization,
            issue_date=cert.issue_date,
            expiration_date=cert.expiration_date,
            credential_id=cert.credential_id,
            credential_url=cert.credential_url
        ))
        
    # Add skills
    for sk in data.skills:
        profile.skills.append(Skill(
            name=sk.name,
            category=sk.category
        ))
        
    # Add honors
    for hon in data.honors:
        profile.honors.append(Honor(
            title=hon.title,
            issuer=hon.issuer,
            issue_date=hon.issue_date,
            description=hon.description
        ))
        
    db.add(profile)
    try:
        db.commit()
        db.refresh(profile)
    except Exception as e:
        db.rollback()
        raise e
        
    return profile

def get_latest_profile(db) -> Optional[Profile]:
    """
    Returns the most recently updated profile dataset.
    """
    return db.query(Profile).order_by(Profile.updated_at.desc()).first()
