# Detector_Lens

**Intelligent Text Analysis | AI-Writing Assessment | Scam Detection**

[Visit Detector_Lens](https://detector-lens.onrender.com) | [API Documentation](https://detector-lens-api.onrender.com/docs) | [GitHub Repository](https://github.com/KaraboKRB/Detector_Lens)

## About Detector_Lens

Detector_Lens is an AI-powered text intelligence product designed to help individuals and businesses better understand digital content and identify potentially suspicious communications.

As digital communication continues to evolve, distinguishing legitimate information from misleading, deceptive or potentially fraudulent content can become increasingly difficult.

Detector_Lens aims to simplify this process by bringing two areas of analysis into one platform:

- **AI-Writing Assessment:** Examines linguistic characteristics commonly associated with AI-generated writing.
- **Scam Detection:** Identifies potential indicators of scams, phishing, fraud and suspicious digital communication.

The product uses artificial intelligence to examine submitted content and provide structured assessments, explanations and practical recommendations.

Its primary objective is to support digital awareness, safer online communication and more informed decision-making.

## Core Capabilities

### 1. AI-Writing Assessment

Examines submitted text for characteristics commonly associated with AI-generated writing.

The assessment provides:

- An AI-writing classification.
- An estimated confidence score.
- An explanation of the assessment.
- Supporting linguistic indicators.

Possible assessment outcomes:

- Likely AI
- Possibly AI
- Inconclusive
- Likely Human

### 2. Scam Detection

Analyses submitted text for potential indicators of deceptive or fraudulent communication.

The assessment focuses on:

- Suspicious communication patterns.
- Potential phishing attempts.
- Fraud-related language.
- Misleading offers and requests.
- Potential manipulation and urgency tactics.

The assessment provides:

- A risk classification.
- An estimated confidence score.
- An explanation of identified concerns.
- Supporting indicators.
- Recommended safety actions.

## Product Development

Detector_Lens is currently in its early public beta stage.

### Current Capabilities

The current version supports **text-based analysis only**.

Users can submit text through the application and receive two independent assessments:

- AI-Writing Assessment.
- Scam Detection.

The application currently uses Google's Gemini API as its AI analysis engine.

### Planned Improvements

Future development will explore expanding Detector_Lens beyond text-based analysis.

**Multimedia Analysis**

- Image analysis.
- Video analysis.
- Link and URL assessment.

**Web Intelligence and External Tools**

- Integration with web-based information sources.
- Retrieval of relevant public scam advisories and threat intelligence.
- Additional tools to support the identification and assessment of suspicious digital content.
- Contextual analysis using relevant external information.

**Data Management**

- Database integration.
- Analysis history and record management.
- Improved data organisation and reporting.

**Digital and Social Media Awareness**

- Monitoring relevant public scam alerts and emerging scam trends.
- Integration with supported social media data sources.
- Notifications about relevant suspicious activity and emerging threats.

These capabilities are planned development areas and are not currently available in the live application.

## Technology Stack

| Technology        | Purpose                |
| ----------------- | ---------------------- |
| HTML5             | Frontend structure     |
| CSS3              | Interface styling      |
| JavaScript        | Frontend functionality |
| Python            | Backend development    |
| FastAPI           | API development        |
| Google Gemini API | AI-powered analysis    |
| Google Gen AI SDK | Gemini integration     |
| Pydantic          | Data validation        |
| Uvicorn           | Backend server         |
| Render            | Application hosting    |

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
│   ├── .python-version
│   └── requirements.txt
│
├── Frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint   | Description          |
| ------ | ---------- | -------------------- |
| GET    | `/`        | API status           |
| GET    | `/health`  | Backend health check |
| POST   | `/analyze` | Text analysis        |

## Deployment

Detector_Lens is publicly hosted using Render.

- **Application:** [https://detector-lens.onrender.com](https://detector-lens.onrender.com)
- **Backend API:** [https://detector-lens-api.onrender.com](https://detector-lens-api.onrender.com)
- **API Documentation:** [https://detector-lens-api.onrender.com/docs](https://detector-lens-api.onrender.com/docs)

The application is currently available as an early public beta.

## Responsible AI and Security

Detector_Lens is designed for defensive digital awareness and content assessment.

Its intended functionality is to:

- Analyse submitted content for potential risks.
- Identify suspicious communication indicators.
- Explain assessment findings.
- Provide practical recommendations for safer digital interactions.

The application is not designed to generate scams, phishing messages, fraudulent communications or instructions for conducting malicious activities.

Analysis is intended to support users in recognising potential risks, not to facilitate harmful activity.

## Limitations

- AI-writing assessments cannot reliably establish who authored a piece of text.
- Confidence scores are model-generated estimates, not statistically calibrated probabilities.
- Scam assessments are indicative and are not definitive proof of fraud.
- Short or ambiguous submissions may produce inconclusive results.
- AI-generated content is not automatically malicious or fraudulent.
- The current version does not independently verify websites, URLs, images or videos.

Users should independently verify suspicious communications and avoid sharing sensitive personal or financial information.

## Future Direction

Detector_Lens aims to evolve into a broader digital content intelligence platform, combining AI-powered analysis, external information sources and additional assessment capabilities.

The long-term objective is to make identifying potentially deceptive digital content more accessible, understandable and useful for everyday internet users and businesses.

---

**Detector_Lens — Understand the content. Identify the signals. Make informed decisions.**

## Running Locally

Detector_Lens can also be run locally for development and testing.

Running the application locally provides an alternative when the hosted backend is slow or temporarily unavailable. This is particularly useful because free hosting services may experience delays after periods of inactivity.

### Requirements

- Python 3.13.5
- Google Gemini API key
- Git

### 1. Clone the repository

```bash
git clone https://github.com/KaraboKRB/Detector_Lens.git
```

### 2. Navigate to the backend directory

```bash
cd Detector_Lens/Backend
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure environment variables

Create a `.env` file inside the `Backend` directory:

```env
GEMINI_API_KEY=your_api_key
GEMINI_MODEL=your_configured_model
```

Replace the placeholders with your own configuration. Keep your API key private and never commit it to GitHub.

### 6. Start the backend

```bash
python -m uvicorn app.main:app --reload
```

The backend API will be available at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 7. Run the frontend

Open the `Frontend` directory and start it using a local development server, such as the VS Code Live Server extension.

The frontend will typically be available at:

`http://127.0.0.1:5500`

**Important:** For local testing, update the `API_URL` in `Frontend/script.js` to:

```javascript
const API_URL = "http://127.0.0.1:8000/analyze";
```

When using the hosted application, switch it back to the deployed backend URL.

### Notes

- The backend and frontend must both be running locally.
- A valid Gemini API key is required for analysis.
- Internet access is still required for Gemini API requests.
- Local execution does not depend on the Render backend.
- Keep `.env` private and do not upload it to your public repository.
