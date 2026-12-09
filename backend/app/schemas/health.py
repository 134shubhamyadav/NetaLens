from datetime import datetime
from pydantic import BaseModel

class HealthCheckResponse(BaseModel):
    status: str
    database_connected: bool
    version: str
    environment: str
    timestamp: datetime
