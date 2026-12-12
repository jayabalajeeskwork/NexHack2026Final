from fastapi import APIRouter
from typing import Dict, Any

router = APIRouter(prefix="/api/v1/analytics", tags=["Geospatial Analytics"])

@router.get("/summary")
def get_analytics_summary():
    return {
        "stateRiskSummary": [
            {"state": "Sikkim", "monitoredKm": 420, "criticalKm": 78, "highKm": 110, "safeKm": 232, "avgRiskScore": 68},
            {"state": "Nagaland", "monitoredKm": 580, "criticalKm": 42, "highKm": 180, "safeKm": 358, "avgRiskScore": 61},
            {"state": "Meghalaya", "monitoredKm": 640, "criticalKm": 35, "highKm": 165, "safeKm": 440, "avgRiskScore": 59},
            {"state": "Manipur", "monitoredKm": 490, "criticalKm": 28, "highKm": 140, "safeKm": 322, "avgRiskScore": 54},
            {"state": "Arunachal", "monitoredKm": 980, "criticalKm": 30, "highKm": 210, "safeKm": 740, "avgRiskScore": 51},
            {"state": "Mizoram", "monitoredKm": 410, "criticalKm": 12, "highKm": 95, "safeKm": 303, "avgRiskScore": 47},
            {"state": "Assam", "monitoredKm": 1650, "criticalKm": 15, "highKm": 120, "safeKm": 1515, "avgRiskScore": 38},
            {"state": "Tripura", "monitoredKm": 380, "criticalKm": 0, "highKm": 25, "safeKm": 355, "avgRiskScore": 24}
        ],
        "modelMetrics": {
            "precision": "94.2%",
            "recall": "91.8%",
            "f1Score": "93.0%",
            "verifiedMatchRate": "92.6%",
            "falsePositiveRate": "5.8%"
        }
    }
