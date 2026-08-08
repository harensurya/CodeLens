from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class ReviewRequest(BaseModel):
    language: str
    code: str

class Issue(BaseModel):
    severity: str
    line: int
    explanation: str
    suggestion: str

class Complexity(BaseModel):
    time: str
    space: str
    explanation: str

class CodeQuality(BaseModel):
    readability: str
    maintainability: str
    modularity: str
    best_practices: str

class ReviewResponse(BaseModel):
    summary: str
    score: int
    complexity: Complexity
    bugs: List[Issue]
    security: List[Issue]
    quality: CodeQuality
    suggestions: List[Dict[str, str]]
    improvedCode: str
