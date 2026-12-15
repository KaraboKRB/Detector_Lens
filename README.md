# Detector_Lens

**AI-Powered Text Analysis for AI-Writing Assessment and Scam Detection**

## Overview

Detector_Lens is an AI-powered text analysis project designed to help individuals and businesses assess digital communications for characteristics commonly associated with AI-generated writing and potential scam-related activity.

The project addresses two areas of digital content analysis:

1. **AI-Writing Assessment:** Examines submitted text for linguistic characteristics commonly associated with AI-generated content.
2. **Scam Detection:** Analyses submitted text for indicators of potential scams, phishing, fraud and suspicious communication.

Detector_Lens uses Google's Gemini API as its underlying language model to perform both assessments and return structured analysis results.

The objective is to simplify the assessment process by providing two independent analyses in one consistent response.

## Core Features

### 1. AI-Writing Assessment

Evaluates submitted text for characteristics commonly associated with AI-generated writing.

Features include:
- AI-writing assessment verdict.
- Confidence score (0–100).
- Explanation of the assessment.
- Supporting linguistic indicators.
- Inconclusive results when the available text provides insufficient evidence.

**Assessment verdicts:**
- Likely AI
- Possibly AI
- Inconclusive
- Likely Human

### 2. Scam Detection

Examines submitted text for suspicious communication patterns and potential scam indicators.

Features include:
- Scam risk classification.
- Confidence score (0–100).
- Explanation of identified risks.
- Supporting suspicious indicators.
- Recommended safety actions.

**Risk levels:**
- Low
- Medium
- High

### 3. Structured Analysis Output

Detector_Lens returns structured JSON responses containing both assessments.

Each assessment includes its own verdict or risk level, confidence score, explanation and indicators.

This allows the results to be consumed by other applications, including a future frontend interface.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend development |
| FastAPI | REST API framework |
| Google Gemini API | AI-powered text analysis |
| Google Gen AI SDK | Gemini integration |
| Pydantic | Data validation and structured responses |
| Uvicorn | ASGI server |
| python-dotenv | Environment variable management |
| Swagger UI | API documentation and testing |

## Backend Architecture

The backend follows a simple request-processing workflow:

1. A client submits text to the API.
2. FastAPI receives the request.
3. The backend validates the submitted text.
4. The analysis service sends the text to Gemini.
5. Gemini performs two independent assessments:
   - AI-writing assessment.
   - Scam detection.
6. Pydantic validates the structured response.
7. FastAPI returns the results as JSON.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns API status. |
| GET | `/health` | Checks backend health. |
| POST | `/analyze` | Analyses submitted text. |

## Project Structure

```text
Detector_Lens/
│
├── Backend/
│   ├── app/
│   │   ├── services/
│   │   │   └── detector.py
│   │   ├── config.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── .gitignore
└── README.md
```

**Note:** The `.env` file is used locally and is excluded from version control.

## Current Development Status

**Backend prototype implemented and tested locally.**

The current implementation supports:
- Text-based analysis.
- Gemini API integration.
- Independent AI-writing and scam assessments.
- Structured JSON responses.
- Confidence estimates.
- Explanations and supporting indicators.
- Recommended safety actions.

The project currently operates as a backend prototype. Frontend development has not yet started, and the application is not publicly deployed.

## Future Improvements

Planned areas of development include:

- Frontend development and user interface integration.
- Improved analysis prompts and assessment consistency.
- Expanded testing and evaluation datasets.
- Integration with external threat-intelligence services.
- Selective web-search capabilities.
- URL reputation checks.
- Database integration for persistent analysis history.
- Support for additional document and communication formats.

## Limitations

- AI-writing assessments cannot reliably prove whether a person or AI authored a piece of text.
- Confidence scores are model-generated estimates, not statistically calibrated probabilities.
- Scam assessments are indicative and should not be treated as definitive verification.
- Short or ambiguous text may produce inconclusive results.
- AI-generated content is not automatically suspicious or fraudulent.

## Disclaimer

Detector_Lens is an experimental project intended for educational and practical development purposes. Its results should be treated as indicators rather than definitive conclusions. Users should independently verify suspicious communications and avoid sharing sensitive information with untrusted services.

---

**Built with Python, FastAPI and Google Gemini.**
