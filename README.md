# CodeLens - AI Code Review Assistant

## About
CodeLens is a modern, full-stack web application that serves as an AI-powered code review assistant. It allows developers to paste their source code and receive an in-depth, automated review covering complexity, bugs, security, code quality, and actionable AI suggestions.

## Features
- **Multi-language Support:** Python, JavaScript, Java, C++, C.
- **Deep Analysis:** Time and Space complexity evaluation.
- **Bug & Security Detection:** Identification of potential issues with exact line numbers.
- **Code Quality Assessment:** Readability, maintainability, and best practices.
- **AI Suggestions & Improvements:** Actionable recommendations and an interactive code diff view.
- **Demo Mode:** Local deterministic analysis available when an LLM API key is not provided.

## Architecture
```mermaid
graph LR
    A[Frontend React Vite] -->|REST API| B[Backend Node Express]
    B -->|REST API| C[Analyzer Python FastAPI]
    C -->|LLM API| D[OpenAI]
```

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Monaco Editor
- **Backend:** Node.js, Express.js
- **Analyzer:** Python, FastAPI, AST Analysis, OpenAI API

## Screenshots
*(Coming soon)*

## Installation
Ensure you have Node.js and Python installed.

1. Clone the repository.
2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
4. Setup analyzer environment:
   ```bash
   cd analyzer
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```

## Environment Variables
Create a `.env` file in the root directory based on `.env.example`:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
ANALYZER_PORT=8000
```

## Running Locally
You can run all services concurrently from the root directory:
```bash
npm install
npm start
```
Alternatively, run them separately:
- **Frontend:** `cd frontend && npm run dev`
- **Backend:** `cd backend && npm run dev`
- **Analyzer:** `cd analyzer && venv\Scripts\activate && uvicorn app.main:app --reload --port 8000`

## API Documentation
### `POST /api/review`
Analyzes provided source code.
**Request:**
```json
{
  "language": "python",
  "code": "def example(): ..."
}
```

## Future Enhancements
- User authentication and review history (MongoDB integration).
- IDE extensions (VS Code, IntelliJ).
- Support for more LLM providers (Anthropic, Google).

## Limitations
- Complexity analysis may fall back to estimation for dynamically typed languages.
- Security analysis is not a replacement for a full security audit.

## Security Considerations
- The application performs static analysis and DOES NOT execute user-submitted code.
- API keys are secured in `.env` and never exposed to the frontend.
