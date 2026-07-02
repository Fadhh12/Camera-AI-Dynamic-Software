# API Contract & Collaboration Guide

This document defines the communication protocols between the **Frontend**, **Backend**, and **AI Development** teams.

## 1. Authentication
*To be implemented in Sprint 2.*
- Base URL: `http://localhost:8000/api/v1`

## 2. Template Management (Backend ↔ Frontend)

### GET `/templates`
List all inspection templates.
**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Metal Bearing Inspection",
    "workflow": [
      {"step": "image_capture", "params": {}},
      {"step": "ai_classification", "params": {"model_id": "defect-v1"}}
    ],
    "created_at": "timestamp"
  }
]
```

### POST `/templates`
Create a new template.
**Request Body:**
```json
{
  "name": "string",
  "workflow": "array",
  "config": "object"
}
```

## 3. Inspection Execution (AI ↔ Backend ↔ Frontend)

### POST `/inspection/run`
Trigger a manual inspection.
**Response:**
```json
{
  "inspection_id": "uuid",
  "status": "processing",
  "live_stream_url": "ws://..."
}
```

## 4. AI Inference Contract (AI ↔ Backend)

### POST `/inference/predict`
Internal endpoint for the backend to call the AI model.
**Request:** `Image (Multipart)`
**Response:**
```json
{
  "prediction": "OK/NG",
  "confidence": 0.98,
  "bounding_boxes": [],
  "heatmap_url": "string"
}
```

## 🧪 Integration Testing
Teams should use **Mock Service Worker (MSW)** or similar tools for local development before integration.
