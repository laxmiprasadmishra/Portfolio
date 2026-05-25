import datetime
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import declarative_base, relationship

Base = declarative_base()

class Profile(Base):
    __tablename__ = 'profiles'

    id = Column(Integer, primary_key=True, autoincrement=True)
    linkedin_id = Column(String(100), unique=True, nullable=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=True)
    headline = Column(String(255), nullable=True)
    bio = Column(Text, nullable=True)
    avatar_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    # Relationships
    experiences = relationship("Experience", back_populates="profile", cascade="all, delete-orphan")
    educations = relationship("Education", back_populates="profile", cascade="all, delete-orphan")
    certifications = relationship("Certification", back_populates="profile", cascade="all, delete-orphan")
    skills = relationship("Skill", back_populates="profile", cascade="all, delete-orphan")
    honors = relationship("Honor", back_populates="profile", cascade="all, delete-orphan")

class Experience(Base):
    __tablename__ = 'experiences'

    id = Column(Integer, primary_key=True, autoincrement=True)
    profile_id = Column(Integer, ForeignKey('profiles.id', ondelete='CASCADE'), nullable=False)
    company = Column(String(150), nullable=False)
    role = Column(String(150), nullable=False)
    location = Column(String(100), nullable=True)
    start_date = Column(String(50), nullable=False)
    end_date = Column(String(50), nullable=True)  # Null if current role
    description = Column(Text, nullable=True)

    profile = relationship("Profile", back_populates="experiences")

class Education(Base):
    __tablename__ = 'educations'

    id = Column(Integer, primary_key=True, autoincrement=True)
    profile_id = Column(Integer, ForeignKey('profiles.id', ondelete='CASCADE'), nullable=False)
    school = Column(String(150), nullable=False)
    degree = Column(String(150), nullable=True)
    field_of_study = Column(String(150), nullable=True)
    start_date = Column(String(50), nullable=True)
    end_date = Column(String(50), nullable=True)

    profile = relationship("Profile", back_populates="educations")

class Certification(Base):
    __tablename__ = 'certifications'

    id = Column(Integer, primary_key=True, autoincrement=True)
    profile_id = Column(Integer, ForeignKey('profiles.id', ondelete='CASCADE'), nullable=False)
    name = Column(String(150), nullable=False)
    issuing_organization = Column(String(150), nullable=False)
    issue_date = Column(String(50), nullable=True)
    expiration_date = Column(String(50), nullable=True)
    credential_id = Column(String(100), nullable=True)
    credential_url = Column(String(500), nullable=True)

    profile = relationship("Profile", back_populates="certifications")

class Skill(Base):
    __tablename__ = 'skills'

    id = Column(Integer, primary_key=True, autoincrement=True)
    profile_id = Column(Integer, ForeignKey('profiles.id', ondelete='CASCADE'), nullable=False)
    name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=True)

    profile = relationship("Profile", back_populates="skills")

class Honor(Base):
    __tablename__ = 'honors'

    id = Column(Integer, primary_key=True, autoincrement=True)
    profile_id = Column(Integer, ForeignKey('profiles.id', ondelete='CASCADE'), nullable=False)
    title = Column(String(150), nullable=False)
    issuer = Column(String(150), nullable=False)
    issue_date = Column(String(50), nullable=True)
    description = Column(Text, nullable=True)

    profile = relationship("Profile", back_populates="honors")
