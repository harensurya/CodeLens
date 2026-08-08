import os
import json
from dotenv import load_dotenv
from openai import AsyncOpenAI
from ..models import ReviewResponse

load_dotenv(dotenv_path='../../.env')

API_KEY = os.getenv("OPENAI_API_KEY")

client = AsyncOpenAI(api_key=API_KEY) if API_KEY and API_KEY != "your_openai_api_key_here" else None

async def get_code_review(code: str, language: str) -> ReviewResponse:
    if not client:
        return _get_demo_review(code, language)
    
    prompt = f"""
    You are an expert AI code reviewer. Analyze the following {language} code.
    Return ONLY a JSON object matching the exact structure requested, with no markdown formatting.
    
    Structure:
    {{
      "summary": "Brief overall summary",
      "score": 0-100 (integer),
      "complexity": {{
        "time": "e.g. O(n)",
        "space": "e.g. O(1)",
        "explanation": "Brief explanation"
      }},
      "bugs": [
        {{ "severity": "High/Medium/Low", "line": line_number, "explanation": "...", "suggestion": "..." }}
      ],
      "security": [
        {{ "severity": "High/Medium/Low", "line": line_number, "explanation": "...", "suggestion": "..." }}
      ],
      "quality": {{
        "readability": "Percentage or descriptive score",
        "maintainability": "Percentage or descriptive score",
        "modularity": "Percentage or descriptive score",
        "best_practices": "Percentage or descriptive score"
      }},
      "suggestions": [
        {{ "title": "...", "description": "..." }}
      ],
      "improvedCode": "Complete improved version of the code"
    }}
    
    Code to analyze:
    ```
    {code}
    ```
    """
    
    try:
        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a code review assistant that outputs strictly JSON."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"}
        )
        
        result_text = response.choices[0].message.content
        result_json = json.loads(result_text)
        return ReviewResponse(**result_json)
    except Exception as e:
        print(f"Error calling OpenAI API: {e}")
        return _get_demo_review(code, language)

def _get_demo_review(code: str, language: str) -> ReviewResponse:
    return ReviewResponse(
        summary="This is a simulated demo review because no valid OpenAI API key was provided. The results are deterministic and generalized.",
        score=75,
        complexity={
            "time": "O(n)",
            "space": "O(1)",
            "explanation": "Assuming a linear scan for demo purposes."
        },
        bugs=[
            {
                "severity": "Medium",
                "line": 1,
                "explanation": "Check if inputs are correctly validated before processing.",
                "suggestion": "Add input validation."
            }
        ],
        security=[],
        quality={
            "readability": "80%",
            "maintainability": "75%",
            "modularity": "70%",
            "best_practices": "85%"
        },
        suggestions=[
            {
                "title": "Use descriptive names",
                "description": "Consider using more descriptive variable names for better readability."
            }
        ],
        improvedCode=code + "\n\n# AI Improved Code (Demo)"
    )
