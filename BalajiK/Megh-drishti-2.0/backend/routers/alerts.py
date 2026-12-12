from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from models.schemas import AlertItem

router = APIRouter(prefix="/api/v1/alerts", tags=["Hazard Alerts"])

ALERTS_DB = [
    {
        "id": "ALT-2026-089",
        "roadId": "NER-SK-NH10",
        "roadName": "NH-10 (Sevoke - Gangtok)",
        "location": "29th Mile / Seti Jhora, Pakyong, Sikkim",
        "coordinates": [27.0500, 88.4667],
        "severity": "CRITICAL",
        "type": "Landslide Risk",
        "riskScore": 92,
        "cause": "InSAR 18.4mm slope displacement + 142mm antecedent cloudburst",
        "status": "ACTIVE",
        "recommendedAction": "AVOID",
        "time": "12 min ago",
        "timestamp": "2026-09-04T16:28:00Z",
        "dispatchStatus": "FIELD_DISPATCHED",
        "meshBroadcast": "BROADCAST_ACTIVE"
    },
    {
        "id": "ALT-2026-088",
        "roadId": "NER-NL-NH29",
        "roadName": "NH-29 (Dimapur - Kohima)",
        "location": "Dzüdza River Bridge sector, Kohima, Nagaland",
        "coordinates": [25.7500, 93.9000],
        "severity": "HIGH",
        "type": "Ground Movement",
        "riskScore": 84,
        "cause": "Active shale slippage and mudslide encroaching right carriage-way",
        "status": "ACTIVE",
        "recommendedAction": "REROUTE",
        "time": "24 min ago",
        "timestamp": "2026-09-04T16:16:00Z",
        "dispatchStatus": "PENDING_VERIFICATION",
        "meshBroadcast": "BROADCAST_ACTIVE"
    }
]

@router.get("", response_model=List[AlertItem])
def get_alerts(
    severity: Optional[str] = Query(None),
    status: Optional[str] = Query(None)
):
    results = ALERTS_DB
    if severity and severity != "ALL":
        results = [a for a in results if a["severity"] == severity]
    if status and status != "ALL":
        results = [a for a in results if a["status"] == status]
    return results

@router.patch("/{alert_id}/status")
def update_alert_status(alert_id: str, new_status: str):
    alert = next((a for a in ALERTS_DB if a["id"] == alert_id), None)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    alert["status"] = new_status
    return alert
