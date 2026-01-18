/* ===============================
   GLOBAL STATE
================================ */

let currentIndex = 0;
let score = 0;
let completed = false;
let guidedMode = false;
let trainingModeEnabled = false;

/* ===============================
   DOM REFERENCES
================================ */

const scenarioTitle = document.getElementById("scenarioTitle");
const scenarioContent = document.getElementById("scenarioContent");
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");
const feedback = document.getElementById("feedback");
const feedbackText = document.getElementById("feedbackText");
const results = document.getElementById("results");
const finalScore = document.getElementById("finalScore");
const reviewSection = document.getElementById("review");
const trainingToggle = document.getElementById("trainingModeToggle");

/* ===============================
   MODE SELECTION
================================ */

function startGuidedMode() {
  guidedMode = true;
  document.getElementById("modeSelection").classList.add("hidden");
  document.getElementById("gameContainer").classList.remove("hidden");

  trainingToggle.disabled = false;
  loadScenario();
}

function startAssessmentMode() {
  guidedMode = false;
  document.getElementById("modeSelection").classList.add("hidden");
  document.getElementById("gameContainer").classList.remove("hidden");

  trainingToggle.disabled = true;
  loadScenario();
}

/* ===============================
   SHUFFLE SCENARIOS
================================ */

function shuffleScenarios(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

shuffleScenarios(scenarios);

/* ===============================
   SCENARIO LOADING
================================ */

function loadScenario() {
  const s = scenarios[currentIndex];

  scenarioTitle.textContent = s.title;
  scenarioContent.innerHTML = s.content_html || s.screenshot_html;
  progressText.textContent = `Scenario ${currentIndex + 1} of ${scenarios.length}`;
  feedback.classList.add("hidden");

  trainingToggle.checked = false;
  trainingModeEnabled = false;

  if (guidedMode) {
    trainingToggle.disabled = false;
  } else {
    trainingToggle.disabled = true;
  }
}

/* ===============================
   ANSWER SUBMISSION
================================ */

function submitAnswer(answer) {
  const s = scenarios[currentIndex];
  let correct = false;

  if (s.type === "ambiguous") {
    correct = answer === "phishing";
  } else {
    correct = answer === s.type;
  }

  score += correct ? 10 : -5;
  scoreText.textContent = `Score: ${score}`;

  feedbackText.innerHTML = `
    <strong>${correct ? "Correct" : "Incorrect"}</strong><br><br>
    ${s.explanation}
  `;

  feedback.classList.remove("hidden");

  if (!guidedMode) {
    trainingToggle.disabled = false;
  }
}

/* ===============================
   SCENARIO NAVIGATION
================================ */

function nextScenario() {
  currentIndex++;

  if (currentIndex >= scenarios.length) {
    completed = true;
    showResults();
  } else {
    loadScenario();
  }
}

/* ===============================
   RESULTS & CERTIFICATE
================================ */

function showResults() {
  results.classList.remove("hidden");
  finalScore.textContent = `Final Score: ${score} / ${scenarios.length * 10}`;
}

function showCertificate() {
  document.getElementById("certificateSection").classList.remove("hidden");
  document.getElementById("certScore").textContent =
    `Score: ${score} / ${scenarios.length * 10}`;
  document.getElementById("certDate").textContent =
    `Date: ${new Date().toLocaleDateString()}`;
}

/* ===============================
   REVIEW MODE
================================ */

function reviewExplanations() {
  reviewSection.innerHTML = "<h2>Scenario Review</h2>";

  scenarios.forEach(s => {
    reviewSection.innerHTML += `
      <div class="review-item">
        <strong>${s.title}</strong><br>
        <em>Type:</em> ${s.type}<br>
        ${s.explanation}
      </div>
    `;
  });

  reviewSection.classList.remove("hidden");
}

/* ===============================
   TRAINING MODE TOGGLE
================================ */

trainingToggle.addEventListener("change", () => {
  trainingModeEnabled = trainingToggle.checked;
  if (trainingModeEnabled) enableAnalysisMode();
});

/* ===============================
   ANALYSIS MODE
================================ */

function enableAnalysisMode() {
  document.querySelectorAll(".email-preview a, .cta-button").forEach(el => {
    el.classList.add("highlight");

    el.addEventListener("click", e => {
      e.preventDefault();
      showTooltip(
        el,
        "This element is commonly abused in phishing attacks. Always verify before interacting."
      );
    });
  });
}

/* ===============================
   TOOLTIP
================================ */

function showTooltip(target, text) {
  const tooltip = document.createElement("div");
  tooltip.className = "tooltip";
  tooltip.textContent = text;

  document.body.appendChild(tooltip);

  const rect = target.getBoundingClientRect();
  tooltip.style.top = rect.bottom + 8 + "px";
  tooltip.style.left = rect.left + "px";

  setTimeout(() => tooltip.remove(), 3000);
}
