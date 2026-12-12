from fastapi import APIRouter, HTTPException
from typing import List
from models.schemas import VerificationRequest, VerificationSubmitPayload, VerificationRecord
from datetime import datetime

router = APIRouter(prefix="/api/v1/verifications", tags=["Field Verification"])

PENDING_TASKS = [
    {
        "id": "VER-REQ-101",
        "roadId": "NER-SK-NH10",
        "roadName": "NH-10 (Sevoke - Gangtok)",
        "location": "29th Mile / Seti Jhora, Sikkim",
        "coordinates": [27.0500, 88.4667],
        "riskLevel": "CRITICAL",
        "aiPrediction": "Massive Debris Flow & Subgrade Collapse (Score: 92)",
        "timeDetected": "05:42 AM Today",
        "status": "PENDING",
        "priority": "URGENT",
        "assignedTeam": "BRO Project Swastik (Unit 44)"
    }
]

SUBMITTED_RECORDS = [
    {
        "id": "VER-LOG-094",
        "roadId": "NER-SK-NH10",
        "roadName": "NH-10 (Sevoke - Gangtok)",
        "inspectorName": "Prem Bhutia (BRO JE-Civil)",
        "timestamp": "2026-09-04T07:10:00Z",
        "timeAgo": "42 min ago",
        "coordinates": [27.0512, 88.4681],
        "roadStatus": "Landslide",
        "severity": "CRITICAL",
        "aiAccuracyRating": "MATCHED_PREDICTION",
        "description": "Confirmed complete breach of retaining crib wall. Approximately 40 meters of asphalt washed away.",
        "photoUrl": "https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?auto=format&fit=crop&w=600&q=80",
        "meshRelayed": True,
        "actionTaken": "Road barriered at Rangpo. Rerouted to NH-717A."
    }
]

@router.get("/pending", response_model=List[VerificationRequest])
def get_pending_tasks():
    return PENDING_TASKS

@router.get("/history", response_model=List[VerificationRecord])
def get_verification_history():
    return SUBMITTED_RECORDS

@router.post("/submit", response_model=VerificationRecord)
def submit_verification(payload: VerificationSubmitPayload):
    new_record = {
        "id": f"VER-LOG-{int(datetime.now().timestamp()) % 10000}",
        "roadId": payload.roadId,
        "roadName": payload.roadName or "Verified Corridor",
        "inspectorName": payload.inspectorName,
        "timestamp": datetime.utcnow().isoformat(),
        "timeAgo": "Just now",
        "coordinates": payload.coordinates,
        "roadStatus": payload.roadStatus,
        "severity": payload.severity,
        "aiAccuracyRating": "GROUND_TRUTH_VERIFIED",
        "description": payload.description,
        "photoUrl": payload.photoUrl,
        "meshRelayed": payload.relayedViaMesh or False,
        "actionTaken": payload.actionTaken or "Dispatched emergency closure advisory."
    }
    SUBMITTED_RECORDS.insert(0, new_record)
    return new_record
