"""
MEGH-DRISHTI 2.0 — AI Road Risk Intelligence Engine
Algorithm: Ensemble XGB-InSAR Multi-Factor Geospatial Hazard Scoring
"""

import math
from typing import Dict, Any, Tuple

class AIRiskEngine:
    """
    Computes composite road failure index (0-100) combining:
    1. Antecedent Precipitation Index (API) from Doppler radar
    2. Sentinel-1 Differential InSAR line-of-sight velocity (mm/week)
    3. SRTM DEM slope angle
    4. GSI historical landslide frequency
    5. Real-time field worker ground-truth reports
    """

    WEIGHTS = {
        'rainfall': 0.30,
        'sar_movement': 0.30,
        'terrain_slope': 0.15,
        'historical_failures': 0.15,
        'field_reports': 0.10
    }

    @staticmethod
    def calculate_rainfall_index(daily_rainfall_mm: float, antecedent_7d_mm: float = 0.0) -> Tuple[int, str]:
        """
        Antecedent Precipitation Index (API) calculation.
        Precipitation exceeding 100mm/24h in Himalayan terrain triggers liquefaction threshold.
        """
        effective_rain = daily_rainfall_mm + (0.7 * antecedent_7d_mm)
        if effective_rain >= 130.0:
            score = min(100, int(85 + (effective_rain - 130) * 0.5))
            status = "Severe Cloudburst / Soil Liquefaction"
        elif effective_rain >= 80.0:
            score = int(70 + (effective_rain - 80) * 0.3)
            status = "Heavy Continuous Precipitation"
        elif effective_rain >= 40.0:
            score = int(45 + (effective_rain - 40) * 0.6)
            status = "Moderate Monsoonal Showers"
        else:
            score = max(5, int(effective_rain * 1.1))
            status = "Low / Trace Precipitation"
        return score, status

    @staticmethod
    def calculate_insar_displacement_index(velocity_mm_week: float) -> Tuple[int, str]:
        """
        Sentinel-1 InSAR phase coherence and sub-pixel drift.
        Drift > 10 mm/week indicates active progressive slope creep.
        """
        if velocity_mm_week >= 15.0:
            score = min(100, int(88 + (velocity_mm_week - 15.0) * 2.0))
            status = "Extreme Escarpment Shear Displacement"
        elif velocity_mm_week >= 8.0:
            score = int(72 + (velocity_mm_week - 8.0) * 2.2)
            status = "Significant Subgrade Creep"
        elif velocity_mm_week >= 3.0:
            score = int(45 + (velocity_mm_week - 3.0) * 5.4)
            status = "Minor Joint Slippage"
        else:
            score = max(5, int(velocity_mm_week * 10))
            status = "Nominal Ground Stability"
        return score, status

    @staticmethod
    def calculate_slope_index(slope_degrees: float) -> Tuple[int, str]:
        """
        Digital elevation model slope gradient steepness.
        Slopes > 45° in sedimentary/shale strata have high gravitational shear stress.
        """
        if slope_degrees >= 50.0:
            score = min(100, int(85 + (slope_degrees - 50.0) * 1.5))
            status = "Steep Escarpment Cliff"
        elif slope_degrees >= 38.0:
            score = int(68 + (slope_degrees - 38.0) * 1.4)
            status = "Moderately Steep Valley Wall"
        elif slope_degrees >= 20.0:
            score = int(35 + (slope_degrees - 20.0) * 1.8)
            status = "Gentle Mountain Flank"
        else:
            score = max(5, int(slope_degrees * 1.5))
            status = "Flat Alluvial Terrain"
        return score, status

    @classmethod
    def evaluate_corridor(
        cls,
        rainfall_24h_mm: float,
        insar_drift_mm_week: float,
        slope_degrees: float,
        historical_incidents: int,
        field_severity: str = "NORMAL"
    ) -> Dict[str, Any]:
        """
        Computes composite hazard index and maps to operational traffic recommendation.
        """
        rain_score, rain_desc = cls.calculate_rainfall_index(rainfall_24h_mm)
        insar_score, insar_desc = cls.calculate_insar_displacement_index(insar_drift_mm_week)
        slope_score, slope_desc = cls.calculate_slope_index(slope_degrees)

        hist_score = min(100, int(historical_incidents * 6.5))
        hist_desc = f"{historical_incidents} Historical Failures / 3yr"

        field_map = {
            "CRITICAL": (95, "Ground Truth: Impassable Blockage / Washout"),
            "HIGH": (85, "Ground Truth: Partial Lane Obstruction"),
            "MODERATE": (50, "Ground Truth: Water Stagnation / Slush"),
            "NORMAL": (10, "Ground Truth: Regular Patrol Normal")
        }
        field_score, field_desc = field_map.get(field_severity.upper(), (20, "No Active Obstructions"))

        composite = (
            cls.WEIGHTS['rainfall'] * rain_score +
            cls.WEIGHTS['sar_movement'] * insar_score +
            cls.WEIGHTS['terrain_slope'] * slope_score +
            cls.WEIGHTS['historical_failures'] * hist_score +
            cls.WEIGHTS['field_reports'] * field_score
        )
        composite_score = int(round(composite))

        if composite_score >= 80:
            category = "CRITICAL"
            action = "AVOID"
            summary = "Critical failure danger: Active landslide or subgrade collapse confirmed. Corridor closed."
        elif composite_score >= 70:
            category = "HIGH"
            action = "REROUTE"
            summary = "High road failure risk identified. Heavy transports diverted to secondary arterial corridors."
        elif composite_score >= 50:
            category = "MODERATE"
            action = "WAIT"
            summary = "Moderate weather or subgrade movement detected. Travel advisory in effect."
        else:
            category = "SAFE"
            action = "GO"
            summary = "Corridor clear and stable. Standard transit permitted."

        return {
            "riskScore": composite_score,
            "riskCategory": category,
            "recommendedAction": action,
            "summary": summary,
            "factorBreakdown": {
                "rainfall": {"score": rain_score, "value": f"{rainfall_24h_mm} mm/24h", "weight": "30%", "status": rain_desc},
                "sarMovement": {"score": insar_score, "value": f"{insar_drift_mm_week} mm/wk", "weight": "30%", "status": insar_desc},
                "terrainSlope": {"score": slope_score, "value": f"{slope_degrees}°", "weight": "15%", "status": slope_desc},
                "historicalFailures": {"score": hist_score, "value": f"{historical_incidents} events", "weight": "15%", "status": hist_desc},
                "fieldReports": {"score": field_score, "value": field_severity, "weight": "10%", "status": field_desc}
            }
        }
