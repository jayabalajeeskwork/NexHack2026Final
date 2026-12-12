from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class RiskFactorItem(BaseModel):
    value: str
    score: int
    weight: str
    status: str

class RoadFactors(BaseModel):
    rainfall: RiskFactorItem
    sarMovement: RiskFactorItem
    terrainSlope: RiskFactorItem
    historicalFailures: RiskFactorItem
    fieldReports: RiskFactorItem

class AlternativeRoute(BaseModel):
    name: str
    extraKm: str
    extraTime: str
    condition: str

class TimelineItem(BaseModel):
    time: str
    title: str
    desc: str
    type: str

class RoadSegment(BaseModel):
    id: str
    name: str
    shortName: str
    highwayNo: str
    state: str
    district: str
    lengthKm: float
    centerCoords: List[float]
    path: List[List[float]]
    riskScore: int
    riskCategory: str
    recommendedAction: str
    lastUpdated: str
    elevation: str
    summary: str
    factors: RoadFactors
    telemetry: Dict[str, str]
    alternativeRoute: Optional[AlternativeRoute] = None
    timeline: List[TimelineItem]

class AlertItem(BaseModel):
    id: str
    roadId: str
    roadName: str
    location: str
    coordinates: List[float]
    severity: str
    type: str
    riskScore: int
    cause: str
    status: str
    recommendedAction: str
    time: str
    timestamp: str
    dispatchStatus: str
    meshBroadcast: str

class VerificationRequest(BaseModel):
    id: str
    roadId: str
    roadName: str
    location: str
    coordinates: List[float]
    riskLevel: str
    aiPrediction: str
    timeDetected: str
    status: str
    priority: str
    assignedTeam: str

class VerificationSubmitPayload(BaseModel):
    roadId: str
    roadName: Optional[str] = "Verified Highway Corridor"
    inspectorName: str
    coordinates: List[float]
    roadStatus: str
    severity: str
    description: str
    photoUrl: Optional[str] = None
    relayedViaMesh: Optional[bool] = False
    actionTaken: Optional[str] = None

class VerificationRecord(BaseModel):
    id: str
    roadId: str
    roadName: str
    inspectorName: str
    timestamp: str
    timeAgo: str
    coordinates: List[float]
    roadStatus: str
    severity: str
    aiAccuracyRating: str
    description: str
    photoUrl: Optional[str] = None
    meshRelayed: bool
    actionTaken: str

class MeshNode(BaseModel):
    id: str
    name: str
    type: str
    location: str
    coordinates: List[float]
    status: str
    battery: str
    rssi: str
    hopsToGateway: int
    lastPing: str
    packetsRelayed: int
    connectedPeers: List[str]

class SystemStatusResponse(BaseModel):
    aiEngine: Dict[str, Any]
    satelliteData: Dict[str, Any]
    weatherData: Dict[str, Any]
    backend: Dict[str, Any]
    offlineMesh: Dict[str, Any]
