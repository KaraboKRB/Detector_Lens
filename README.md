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
