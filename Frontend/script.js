
// =====================================
// DETECTOR_LENS — BACKEND INTEGRATION
// =====================================

const textInput = document.getElementById("textInput");
const analyzeButton = document.getElementById("analyzeButton");

const API_URL = "https://detector-lens-api.onrender.com/analyze";

const resultContainer = document.getElementById("analysisResult");


// =====================================
// ANALYZE TEXT
// =====================================

analyzeButton.addEventListener("click", async () => {

    const submittedText = textInput.value.trim();

    if (!submittedText) {
        showMessage("Please enter some text before starting the analysis.");
        return;
    }

    setLoading(true);

    try {

        const response = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text: submittedText
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Analysis failed. Please try again."
            );
        }

        displayResults(data.analysis);

    } catch (error) {

        console.error("Detector_Lens error:", error);

        showMessage(
            "Unable to connect to the analysis service. Please check that the backend is running."
        );

    } finally {

        setLoading(false);

    }

});


// =====================================
// LOADING STATE
// =====================================

function setLoading(isLoading) {

    analyzeButton.disabled = isLoading;

    analyzeButton.innerHTML = isLoading
        ? "Analyzing..."
        : 'Analyze text <span>→</span>';

}


// =====================================
// DISPLAY MESSAGE
// =====================================

function showMessage(message) {

    resultContainer.hidden = false;

    resultContainer.innerHTML = `
        <p class="result-message">
            ${escapeHTML(message)}
        </p>
    `;

}


// =====================================
// DISPLAY ACTUAL RESULTS
// =====================================

function displayResults(analysis) {

    const ai = analysis.ai_writing;
    const scam = analysis.scam;

    resultContainer.hidden = false;

    resultContainer.innerHTML = `

        <div class="result-header">
            <span>ANALYSIS RESULTS</span>
            <span class="demo-label">LIVE ANALYSIS</span>
        </div>

        <div class="result-grid">

            <div class="result-card">

                <span class="result-category">
                    AI WRITING ASSESSMENT
                </span>

                <h3>${escapeHTML(formatVerdict(ai.verdict))}</h3>

                <p>Confidence: ${ai.confidence}%</p>

                <p>${escapeHTML(ai.explanation)}</p>

                <ul>
                    ${ai.indicators.map(item =>
                        `<li>${escapeHTML(item)}</li>`
                    ).join("")}
                </ul>

            </div>


            <div class="result-card">

                <span class="result-category">
                    SCAM DETECTION
                </span>

                <h3>${escapeHTML(scam.risk_level.toUpperCase())} RISK</h3>

                <p>Confidence: ${scam.confidence}%</p>

                <p>${escapeHTML(scam.explanation)}</p>

                <ul>
                    ${scam.indicators.map(item =>
                        `<li>${escapeHTML(item)}</li>`
                    ).join("")}
                </ul>

                <p class="recommendation">
                    ${escapeHTML(scam.recommended_action)}
                </p>

            </div>

        </div>

        <p class="result-disclaimer">
            AI-generated assessments are indicative, not definitive proof.
        </p>

    `;

    resultContainer.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


// =====================================
// FORMAT AI VERDICT
// =====================================

function formatVerdict(verdict) {

    const labels = {
        likely_ai: "Likely AI",
        possibly_ai: "Possibly AI",
        inconclusive: "Inconclusive",
        likely_human: "Likely Human"
    };

    return labels[verdict] || "Inconclusive";

}


// =====================================
// ESCAPE HTML
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}
