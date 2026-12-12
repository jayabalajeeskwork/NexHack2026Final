"""
MEGH-DRISHTI 2.0 — FastAPI REST API Entrypoint
SIH 2026 Prototype
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import roads, alerts, verifications, mesh, analytics

app = FastAPI(
    title="MEGH-DRISHTI 2.0 API",
    description="AI-Based Road Safety and Risk Monitoring System for the North Eastern Region (NER)",
    version="2.0.4",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Enable CORS for Vite frontend (http://localhost:3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include sub-routers
app.include_router(roads.router)
app.include_router(alerts.router)
app.include_router(verifications.router)
app.include_router(mesh.router)
app.include_router(analytics.router)

@app.get("/api/v1/system/status")
def get_system_status():
    return {
        "aiEngine": {"status": "ONLINE", "latency": "42ms", "model": "Ensemble XGB-InSAR v2.4"},
        "satelliteData": {"status": "AVAILABLE", "pass": "Sentinel-1B IW (Ascending)", "lastSync": "18 min ago"},
        "weatherData": {"status": "LIVE", "source": "IMD Doppler Radar & ERA5", "rainCoverage": "84%"},
        "backend": {"status": "CONNECTED", "url": "http://localhost:8000/api/v1 (FastAPI Production)"},
        "offlineMesh": {"status": "ACTIVE", "protocol": "ESP-BLE Mesh v1.2", "activeNodes": 8, "pendingSync": 3}
    }

@app.get("/")
def root():
    return {
        "service": "MEGH-DRISHTI 2.0 Backend",
        "region": "North Eastern Region (NER)",
        "version": "2.0.4",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
