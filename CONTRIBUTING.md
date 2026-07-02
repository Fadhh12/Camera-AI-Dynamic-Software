# Contributing Guide

Welcome to the **Camera AI – Dynamic Software** project! Since we are working across Frontend, Backend, and AI roles, please follow these guidelines to stay in sync.

## 🌿 Branching Strategy
We use a feature-branching workflow:
- `main`: Production-ready code.
- `develop`: Integration branch for the current sprint.
- `feature/[role]-[task-name]`: Individual tasks (e.g., `feature/fe-workflow-builder`).

## 🛠 Role Collaboration

### Frontend ↔ Backend
- All API changes must be updated in `docs/API_CONTRACT.md` before implementation.
- Use **Snake Case** for JSON keys to match the AI/Python backend.

### Backend ↔ AI
- AI models should be wrapped in a consistent FastAPI sub-service.
- Inference results should include a `task_id` for tracking.

## 🧪 Testing Requirements
- **Frontend**: Run `npm run lint` and verify responsive layouts on Desktop (1440px) and Tablet (768px).
- **Backend**: Ensure all endpoints return the correct JSON schema defined in the contract.
- **AI**: Provide validation metrics (Precision/Recall) for any new model versions.

## 🎨 Design Standards
- Follow the CSS Variables defined in `apps/web/src/styles/variables.css`.
- Aim for a "Premium Industrial" look: High contrast, subtle borders, and smooth transitions.
