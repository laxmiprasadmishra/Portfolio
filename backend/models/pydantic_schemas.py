from typing import List, Optional
from pydantic import BaseModel, EmailStr, HttpUrl, Field

class ExperienceSchema(BaseModel):
    company: str = Field(..., max_length=150)
    role: str = Field(..., max_length=150)
    location: Optional[str] = Field(None, max_length=100)
    start_date: str = Field(..., max_length=50)
    end_date: Optional[str] = Field(None, max_length=50)
    description: Optional[str] = None

class EducationSchema(BaseModel):
    school: str = Field(..., max_length=150)
    degree: Optional[str] = Field(None, max_length=150)
    field_of_study: Optional[str] = Field(None, max_length=150)
    start_date: Optional[str] = Field(None, max_length=50)
    end_date: Optional[str] = Field(None, max_length=50)

class CertificationSchema(BaseModel):
    name: str = Field(..., max_length=150)
    issuing_organization: str = Field(..., max_length=150)
    issue_date: Optional[str] = Field(None, max_length=50)
    expiration_date: Optional[str] = Field(None, max_length=50)
    credential_id: Optional[str] = Field(None, max_length=100)
    credential_url: Optional[str] = Field(None, max_length=500)

class SkillSchema(BaseModel):
    name: str = Field(..., max_length=100)
    category: Optional[str] = Field(None, max_length=50)

class HonorSchema(BaseModel):
    title: str = Field(..., max_length=150)
    issuer: str = Field(..., max_length=150)
    issue_date: Optional[str] = Field(None, max_length=50)
    description: Optional[str] = None

class LinkedInProfileIngest(BaseModel):
    linkedin_id: Optional[str] = Field(None, max_length=100)
    name: str = Field(..., max_length=100)
    email: Optional[EmailStr] = None
    headline: Optional[str] = Field(None, max_length=255)
    bio: Optional[str] = None
    avatar_url: Optional[str] = Field(None, max_length=500)
    
    experiences: List[ExperienceSchema] = []
    educations: List[EducationSchema] = []
    certifications: List[CertificationSchema] = []
    skills: List[SkillSchema] = []
    honors: List[HonorSchema] = []

class ProfileResponse(BaseModel):
    id: int
    linkedin_id: Optional[str]
    name: str
    email: Optional[str]
    headline: Optional[str]
    bio: Optional[str]
    avatar_url: Optional[str]
    
    experiences: List[ExperienceSchema]
    educations: List[EducationSchema]
    certifications: List[CertificationSchema]
    skills: List[SkillSchema]
    honors: List[HonorSchema]

    class Config:
        from_attributes = True
        # backward compatibility for pydantic v1:
        orm_mode = True
        from_orm = True
        getter_dict = None
