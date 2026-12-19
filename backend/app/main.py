from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="NidanAgro Epidemiological Telemetry API", version="2.4.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class TelemetryPayload(BaseModel):
    plot_id: str
    temp: float
    rh: float
    wet: float
    wind: float = 5.0
    battery_v: float = 4.1

TELEMETRY_STORE: dict[str, TelemetryPayload] = {}

@app.get("/health")
def health_check():
    return {"status": "online", "service": "NidanAgro Agrometeorological Engine"}

@app.post("/api/v1/telemetry")
def ingest_telemetry(payload: TelemetryPayload):
    TELEMETRY_STORE[payload.plot_id] = payload
    return {"accepted": True, "plot_id": payload.plot_id, "data": payload}

@app.get("/api/v1/telemetry/{plot_id}")
def get_latest_telemetry(plot_id: str):
    if plot_id in TELEMETRY_STORE:
        return TELEMETRY_STORE[plot_id]
    return {"plot_id": plot_id, "temp": 24.2, "rh": 87.0, "wet": 7.5, "wind": 4.5, "battery_v": 4.12}
