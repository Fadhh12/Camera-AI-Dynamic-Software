# Camera AI – Dynamic Software

A high-performance AI Vision Platform designed for industrial automation. This platform allows for rapid deployment of visual inspection tasks through a modular, configuration-driven architecture.

## 🚀 Overview

The **Camera AI – Dynamic Software** replaces rigid, hardcoded inspection logic with a flexible workflow system. Users can define inspection templates, configure AI parameters, and monitor results in real-time without modifying source code.

## 👥 Roles & Responsibilities

This project is built for collaboration between three core domains:

| Role | Focus | Tech Stack |
| :--- | :--- | :--- |
| **Frontend** | Dashboard, Workflow Builder, Live Monitoring | Next.js, TypeScript, CSS Modules |
| **Backend** | API Services, Workflow Orchestrator, Database | FastAPI, PostgreSQL, Redis |
| **AI Development** | Model Training, Inference Pipeline, Defect Classification | Python, PyTorch/YOLO, OpenCV |

## 🛠 Project Structure

```text
camera-ai-dynamic/
├── apps/
│   ├── web/          # Frontend Dashboard (Next.js)
│   ├── api/          # Backend Services (FastAPI)
│   └── ai/           # AI Inference Logic (Python)
├── docs/             # Documentation & API Contracts
└── shared/           # Shared types and configurations
```

## 📝 Setup Instructions

### Frontend (User Role)
1. Navigate to `apps/web`
2. Run `npm install`
3. Start development server: `npm run dev`

### API Contract
Refer to `docs/API_CONTRACT.md` for endpoint definitions and data models.

## 📅 Roadmap (Sprint 1 & 2)
- **Sprint 1**: Foundation, Template CRUD, AI Dataset Prep.
- **Sprint 2**: Workflow Execution, Live Camera View, Integration.
