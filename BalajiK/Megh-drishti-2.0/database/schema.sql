-- MEGH-DRISHTI 2.0 — PostgreSQL + PostGIS Geospatial DDL
-- Strategic Road Safety and Risk Monitoring System for the North Eastern Region (NER)

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Strategic Highway Corridors
CREATE TABLE IF NOT EXISTS road_corridors (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    short_name VARCHAR(100) NOT NULL,
    highway_no VARCHAR(50) NOT NULL,
    state VARCHAR(100) NOT NULL,
    district VARCHAR(150) NOT NULL,
    length_km NUMERIC(6, 2) NOT NULL,
    elevation_meters INTEGER,
    risk_score INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
    risk_category VARCHAR(20) CHECK (risk_category IN ('SAFE', 'MODERATE', 'HIGH', 'CRITICAL')),
    recommended_action VARCHAR(20) CHECK (recommended_action IN ('GO', 'WAIT', 'REROUTE', 'AVOID')),
    geom GEOMETRY(LineString, 4326) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_road_corridors_geom ON road_corridors USING GIST (geom);
CREATE INDEX IF NOT EXISTS idx_road_corridors_risk ON road_corridors (risk_score DESC);

-- 2. Time-Series Telemetry & Multi-Factor Inputs
CREATE TABLE IF NOT EXISTS corridor_telemetry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    corridor_id VARCHAR(50) REFERENCES road_corridors(id) ON DELETE CASCADE,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    rainfall_24h_mm NUMERIC(6, 2),
    insar_displacement_mm_week NUMERIC(6, 2),
    slope_angle_deg NUMERIC(4, 2),
    pore_water_pressure_kpa NUMERIC(5, 2),
    soil_saturation_pct NUMERIC(5, 2),
    vibration_frequency_hz NUMERIC(5, 2),
    traffic_halt_vehicles INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_telemetry_corridor_time ON corridor_telemetry (corridor_id, recorded_at DESC);

-- 3. Automated Incident & Alert Logs
CREATE TABLE IF NOT EXISTS hazard_alerts (
    id VARCHAR(50) PRIMARY KEY,
    corridor_id VARCHAR(50) REFERENCES road_corridors(id),
    severity VARCHAR(20) CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    alert_type VARCHAR(100) NOT NULL,
    risk_score INTEGER NOT NULL,
    cause TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'UNDER_REVIEW', 'RESOLVED')),
    recommended_action VARCHAR(20) NOT NULL,
    location_desc TEXT NOT NULL,
    geom GEOMETRY(Point, 4326) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_alerts_geom ON hazard_alerts USING GIST (geom);

-- 4. Field Ground-Truth Verifications (Mobile / Drone / Patrol)
CREATE TABLE IF NOT EXISTS field_verifications (
    id VARCHAR(50) PRIMARY KEY,
    corridor_id VARCHAR(50) REFERENCES road_corridors(id),
    inspector_name VARCHAR(150) NOT NULL,
    road_status VARCHAR(50) NOT NULL CHECK (road_status IN ('Normal', 'Damaged', 'Blocked', 'Landslide', 'Flooded', 'Unsafe')),
    severity VARCHAR(20) NOT NULL,
    description TEXT NOT NULL,
    photo_url TEXT,
    relayed_via_mesh BOOLEAN DEFAULT FALSE,
    action_taken TEXT,
    geom GEOMETRY(Point, 4326) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_verifications_geom ON field_verifications USING GIST (geom);

-- 5. ESP32 + BLE Mesh Hill Nodes
CREATE TABLE IF NOT EXISTS mesh_nodes (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    node_type VARCHAR(50) CHECK (node_type IN ('WORKER_DEVICE', 'RELAY_NODE', 'GATEWAY_NODE', 'CONTROL_NODE')),
    location_desc TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'ONLINE',
    battery_pct INTEGER,
    rssi_dbm VARCHAR(20),
    hops_to_gateway INTEGER DEFAULT 0,
    packets_relayed INTEGER DEFAULT 0,
    geom GEOMETRY(Point, 4326) NOT NULL,
    last_ping TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_mesh_nodes_geom ON mesh_nodes USING GIST (geom);

-- Geospatial Helper Function: Find Corridors within Risk Radius
CREATE OR REPLACE FUNCTION get_corridors_near_point(
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    radius_meters DOUBLE PRECISION
)
RETURNS TABLE (
    corridor_id VARCHAR,
    highway_no VARCHAR,
    name VARCHAR,
    distance_meters DOUBLE PRECISION,
    risk_score INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        r.id,
        r.highway_no,
        r.name,
        ST_Distance(r.geom::geography, ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography) AS distance_meters,
        r.risk_score
    FROM road_corridors r
    WHERE ST_DWithin(r.geom::geography, ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography, radius_meters)
    ORDER BY distance_meters ASC;
END;
$$ LANGUAGE plpgsql;
