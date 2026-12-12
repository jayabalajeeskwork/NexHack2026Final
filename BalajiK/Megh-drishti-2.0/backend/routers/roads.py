from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from models.schemas import RoadSegment
from services.ai_risk_engine import AIRiskEngine

router = APIRouter(prefix="/api/v1/roads", tags=["Road Corridors"])

# Initial baseline dataset matching North Eastern Region
ROADS_DB = [
    {
        "id": "NER-SK-NH10",
        "name": "NH-10 (Sevoke - Teesta - Gangtok Corridor)",
        "shortName": "NH-10 Sevoke - Gangtok",
        "highwayNo": "NH-10",
        "state": "Sikkim",
        "district": "Pakyong & East Sikkim",
        "lengthKm": 78.4,
        "centerCoords": [27.2038, 88.5284],
        "path": [
            [26.8833, 88.4667],
            [26.9667, 88.4833],
            [27.0500, 88.4667],
            [27.1167, 88.5000],
            [27.1833, 88.5167],
            [27.2667, 88.5500],
            [27.3300, 88.6167]
        ],
        "riskScore": 92,
        "riskCategory": "CRITICAL",
        "recommendedAction": "AVOID",
        "lastUpdated": "12 min ago",
        "elevation": "1,437m",
        "summary": "Massive debris flow triggered near 29th Mile / Seti Jhora. Severe subgrade washout following 142mm antecedent precipitation.",
        "factors": {
            "rainfall": {"value": "142 mm / 24hr", "score": 95, "weight": "30%", "status": "Severe Cloudburst"},
            "sarMovement": {"value": "18.4 mm/week", "score": 92, "weight": "30%", "status": "Extreme Slope Displacement"},
            "terrainSlope": {"value": "54° angle", "score": 88, "weight": "15%", "status": "Steep Escarpment"},
            "historicalFailures": {"value": "14 incidents / 3yr", "score": 90, "weight": "15%", "status": "Chronic Sinking Zone"},
            "fieldReports": {"value": "3 Active Reports", "score": 95, "weight": "10%", "status": "Road Blocked / Washout"}
        },
        "telemetry": {
            "porePressure": "7.8 kPa (Crit)",
            "vibrationFreq": "14.2 Hz (Micro-tremor)",
            "soilSaturation": "96%",
            "trafficHaltCount": "240+ vehicles stranded"
        },
        "alternativeRoute": {
            "name": "Via Lava - Algarah - Reshi Corridor (NH-717A)",
            "extraKm": "+34 km",
            "extraTime": "+1 hr 45 min",
            "condition": "Clear, light fog"
        },
        "timeline": [
            {"time": "04:15 AM", "title": "Precipitation Threshold Exceeded", "desc": "Rain gauge crossed 110mm saturation trigger.", "type": "hazard"},
            {"time": "05:30 AM", "title": "Sentinel-1 SAR InSAR Processing", "desc": "Interferometric coherence loss flagged 18mm displacement.", "type": "ai"},
            {"time": "05:42 AM", "title": "AI Risk Engine Flagged 92/100", "desc": "Critical risk category generated automatically.", "type": "ai"},
            {"time": "06:05 AM", "title": "Autonomous Alert Broadcast", "desc": "SMS/App advisory pushed to Sikkim Traffic Police & BRO.", "type": "alert"},
            {"time": "06:30 AM", "title": "Offline Mesh Packet Dispatched", "desc": "ESP32 node relay transmitted roadblock warning to field units.", "type": "mesh"},
            {"time": "07:10 AM", "title": "Field Ground Truth Verified", "desc": "BRO Officer P. Bhutia logged 40m roadbed subsidence.", "type": "field"}
        ]
    },
    {
        "id": "NER-NL-NH29",
        "name": "NH-29 (Dimapur - Chumukedima - Kohima)",
        "shortName": "NH-29 Dimapur - Kohima",
        "highwayNo": "NH-29",
        "state": "Nagaland",
        "district": "Dimapur & Kohima",
        "lengthKm": 68.2,
        "centerCoords": [25.7500, 93.9000],
        "path": [
            [25.9080, 93.7270],
            [25.8450, 93.7800],
            [25.7800, 93.8300],
            [25.7100, 93.9100],
            [25.6700, 94.1000]
        ],
        "riskScore": 84,
        "riskCategory": "HIGH",
        "recommendedAction": "REROUTE",
        "lastUpdated": "24 min ago",
        "elevation": "1,260m",
        "summary": "Active rockfall and soil creep between Phesama and Dzüdza bridge. Mudslide partially blocking single lane.",
        "factors": {
            "rainfall": {"value": "88 mm / 24hr", "score": 82, "weight": "30%", "status": "Heavy Continuous Rain"},
            "sarMovement": {"value": "11.2 mm/week", "score": 86, "weight": "30%", "status": "Significant Progressive Creep"},
            "terrainSlope": {"value": "46° angle", "score": 80, "weight": "15%", "status": "Shear-prone Shale"},
            "historicalFailures": {"value": "9 incidents / 3yr", "score": 85, "weight": "15%", "status": "Recurring Monsoonal Slump"},
            "fieldReports": {"value": "2 Active Reports", "score": 88, "weight": "10%", "status": "Partial Lane Obstruction"}
        },
        "telemetry": {
            "porePressure": "5.9 kPa",
            "vibrationFreq": "8.7 Hz",
            "soilSaturation": "84%",
            "trafficHaltCount": "Single-file slow crawl"
        },
        "alternativeRoute": {
            "name": "Via Niuland - Kohima Bypass Road",
            "extraKm": "+21 km",
            "extraTime": "+55 min",
            "condition": "Slow moving, accessible to 4x4"
        },
        "timeline": [
            {"time": "06:10 AM", "title": "IMD Rain Alert Raised", "desc": "Precipitation rate 14mm/hr recorded at Chumukedima.", "type": "hazard"},
            {"time": "07:20 AM", "title": "AI Risk Engine Calculation", "desc": "Assigned risk index of 84 (High Risk).", "type": "ai"},
            {"time": "07:45 AM", "title": "Traffic Reroute Bulletin", "desc": "Advisory sent to Kohima District Administration.", "type": "alert"},
            {"time": "08:15 AM", "title": "Field Inspector Dispatched", "desc": "Nagaland PWD field crew inspecting Dzüdza gorge.", "type": "field"}
        ]
    }
]

@router.get("", response_model=List[RoadSegment])
def list_roads(
    state: Optional[str] = Query(None, description="Filter by NER state"),
    riskCategory: Optional[str] = Query(None, description="Filter by risk level"),
    search: Optional[str] = Query(None, description="Keyword search in road name or district")
):
    results = ROADS_DB
    if state and state != "ALL":
        results = [r for r in results if r["state"].lower() == state.lower()]
    if riskCategory and riskCategory != "ALL":
        results = [r for r in results if r["riskCategory"] == riskCategory]
    if search:
        q = search.lower()
        results = [r for r in results if q in r["name"].lower() or q in r["district"].lower() or q in r["highwayNo"].lower()]
    return results

@router.get("/{road_id}", response_model=RoadSegment)
def get_road_details(road_id: str):
    road = next((r for r in ROADS_DB if r["id"] == road_id), None)
    if not road:
        raise HTTPException(status_code=404, detail=f"Road corridor {road_id} not found")
    return road

@router.post("/{road_id}/recalculate")
def recalculate_risk(
    road_id: str,
    rainfall_mm: float,
    insar_drift_mm: float,
    slope_deg: float,
    historical_count: int
):
    evaluation = AIRiskEngine.evaluate_corridor(
        rainfall_24h_mm=rainfall_mm,
        insar_drift_mm_week=insar_drift_mm,
        slope_degrees=slope_deg,
        historical_incidents=historical_count
    )
    return {"roadId": road_id, "evaluation": evaluation}
