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
- Scam assessments are indicative and should not be treated as definitive verification.
- Short or ambiguous text may produce inconclusive results.
- AI-generated content is not automatically suspicious or fraudulent.

## Disclaimer

Detector_Lens is an experimental project intended for educational and practical development purposes. Its results should be treated as indicators rather than definitive conclusions. Users should independently verify suspicious communications and avoid sharing sensitive information with untrusted services.

---

**Built with Python, FastAPI and Google Gemini.**
