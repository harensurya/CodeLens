from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .models import ReviewRequest, ReviewResponse
from .services.ai_service import get_code_review

app = FastAPI(title="CodeLens Analyzer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "analyzer"}

@app.post("/api/analyze", response_model=ReviewResponse)
async def analyze_code(request: ReviewRequest):
    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code cannot be empty")
    
    try:
        # For this version, we route everything through the AI service.
        # The AI service will check for the OpenAI key and use Demo mode if absent.
        review = await get_code_review(request.code, request.language)
        return review
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
