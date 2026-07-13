# **VIVE** — AI-Representative Professional Portfolio

## Live Demo
👉 **[Live Portfolio Application](https://laxmiprasadmishra.github.io/Portfolio/)**

## Overview
**VIVE** is a full-stack professional portfolio application built to showcase engineering skills, projects, and experiences dynamically. Unlike traditional portfolios, VIVE features a **fully integrated AI Representative Chatbot** capable of answering questions about the developer's background, filtering projects, toggling styling themes, and programmatically controlling the UI (scrolling to sections, filtering tech tags, etc.).

Additionally, VIVE includes a robust **LinkedIn Ingestion Engine** that can pull real-time professional data (experience, skills, certifications, education) via OAuth and automatically update the SQLite database backend.

---

## 🚀 Key Features

*   **AI Representative Chatbot**: A custom portfolio chatbot built with FastAPI and an LLM engine that answers queries about experience and skills, with **direct UI control actions** (e.g. scroll to sections, filter projects by tag, switch between dark/light mode).
*   **LinkedIn Ingestion Pipeline**: Live integration with LinkedIn API (via OAuth 2.0 and OIDC callback) to ingest and update professional profiles.
*   **Dynamic Tech-Stack Filters**: Responsive grid layout for projects with on-the-fly tag filtering (e.g., Go, Python, React, GCP).
*   **Interactive Resume Page**: Elegant, print-friendly Resume view that serves as an alternate route (`/resume`).
*   **Visitor Traffic Analytics & Logging**: Captures key browser/device parameters (screen size, user agent, referrer, IP) to local database for traffic pattern analysis.
*   **Live Contact Portal**: Clean, validated contact form that saves incoming messages for immediate review.
*   **Premium Glassmorphic Design System**: Exquisite typography, harmony-based dark mode, custom scrollbars, and fine-tuned animations.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React (v19), Vite, Tailwind CSS (v4), Lucide Icons |
| **Backend** | FastAPI (Python 3.11), SQLAlchemy, Uvicorn |
| **Database** | SQLite (Production-ready local database) |
| **Integrations** | LinkedIn OAuth 2.0, LinkedIn OIDC Profile API |
| **Deployment** | Docker (Multi-stage build), GCP Cloud Run |

---

## 📁 Repository Structure
```
├── backend/                  # FastAPI Backend API Service
│   ├── database/             # SQLite databases and JSON messages/logs (Ignored in Git)
│   ├── models/               # SQLAlchemy DB models & Pydantic validation schemas
│   ├── services/             # LinkedIn API OAuth & DB CRUD handlers
│   ├── static/               # Compiled frontend static files (Served in production)
│   ├── chatbot.py            # AI representation/LLM chatbot logic
│   ├── main.py               # Main FastAPI entry point and router endpoints
│   └── requirements.txt      # Python backend dependencies
├── frontend/                 # React Frontend Application
│   ├── src/                  # React source files (components, styles, assets)
│   │   ├── components/       # Component modular sections (Hero, Resume, Chatbot, etc.)
│   │   └── index.css         # Main Tailwind styling definitions
│   ├── vite.config.js        # Vite compilation configuration
│   └── package.json          # React dependencies & scripts
├── Dockerfile                # Production multi-stage Docker build
├── .dockerignore             # Docker build ignores
├── .gcloudignore             # GCP deployment ignores
└── README.md                 # Main Documentation (This file)
```

---

## 💻 Local Setup & Development

### Prerequisites
*   Node.js (v20+)
*   Python (3.11+)

### 1. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # macOS/Linux:
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   The backend API docs will be live at `http://localhost:8000/docs`.

### 2. Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will be live at `http://localhost:5173`.

---

## 🐳 Production Deployment (Docker + GCP)

VIVE is designed to run in a containerized environment. The multi-stage `Dockerfile` compiles the React frontend first and then packages the FastAPI server to host the static assets directly.

### Running with Docker Locally
1. Build the Docker image:
   ```bash
   docker build -t vive-portfolio .
   ```
2. Run the container:
   ```bash
   docker run -p 8080:8080 -e PORT=8080 --name vive-instance vive-portfolio
   ```
3. Visit the app at `http://localhost:8080`.

### Deploying to Google Cloud Run
Deploy directly from your local system to Cloud Run using `gcloud`:
```bash
gcloud run deploy vive --source . --region europe-west1 --project vive-497319 --allow-unauthenticated
```
