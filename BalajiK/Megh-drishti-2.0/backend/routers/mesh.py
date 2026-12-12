from fastapi import APIRouter
from typing import List, Dict, Any
from models.schemas import MeshNode
from datetime import datetime

router = APIRouter(prefix="/api/v1/mesh", tags=["Offline BLE Mesh"])

NODES_DB = [
    {
        "id": "NODE-ESP-01",
        "name": "Teesta Gorge Relay Alpha",
        "type": "RELAY_NODE",
        "location": "NH-10 km 28 (Sikkim)",
        "coordinates": [27.0500, 88.4667],
        "status": "ONLINE",
        "battery": "94%",
        "rssi": "-64 dBm",
        "hopsToGateway": 1,
        "lastPing": "4s ago",
        "packetsRelayed": 1248,
        "connectedPeers": ["NODE-ESP-02", "NODE-FLD-101"]
    },
    {
        "id": "NODE-ESP-02",
        "name": "Rangpo Gateway Node",
        "type": "GATEWAY_NODE",
        "location": "Rangpo Checkpost Bridge",
        "coordinates": [27.1750, 88.5280],
        "status": "ONLINE",
        "battery": "100% (Mains Solar)",
        "rssi": "-52 dBm",
        "hopsToGateway": 0,
        "lastPing": "2s ago",
        "packetsRelayed": 3410,
        "connectedPeers": ["NODE-ESP-01", "NODE-AUTH-01"]
    }
]

@router.get("/status")
def get_mesh_status():
    return {
        "nodes": NODES_DB,
        "networkStats": {
            "internetStatus": "OFFLINE_FALLBACK",
            "meshActive": True,
            "connectedNodes": len(NODES_DB),
            "packetsQueued": 3,
            "lastSync": "2 min ago",
            "channelFreq": "2.4 GHz ISM / BLE 5.0 Long Range"
        }
    }

@router.post("/dispatch-packet")
def dispatch_mesh_packet(packet_data: Dict[str, Any]):
    return {
        "success": True,
        "packetId": f"PKT-{int(datetime.now().timestamp()) % 1000000}",
        "hops": ["NODE-FLD-101", "NODE-ESP-01", "NODE-ESP-02", "NODE-AUTH-01"],
        "latencyMs": 142,
        "timestamp": datetime.utcnow().isoformat()
    }
