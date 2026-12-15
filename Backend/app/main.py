
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from app.services.detector import analyze_text

app = FastAPI(
    title="Detector_Lens API",
    description="AI-powered content and scam detection API.",
    version="1.0.0"
)


class AnalysisRequest(BaseModel):
    text: str


@app.get("/")
async def root():
    return {
        "message": "Detector_Lens API is running",
        "status": "online"
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.post("/analyze")
async def analyze(request: AnalysisRequest):
    try:
        result = analyze_text(request.text)

        return {
            "status": "success",
            "analysis": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Analysis failed. Check the backend logs."
        )
