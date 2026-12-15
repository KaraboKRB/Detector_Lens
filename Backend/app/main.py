from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel , Field


from app.services.detector import analyze_text

app = FastAPI(
    title="Detector_Lens API",
    description="AI-powered content and scam detection API.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "https://detector-lens.onrender.com"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class AnalysisRequest(BaseModel):
    text: str = Field(min_length=1, max_length=5000)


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
