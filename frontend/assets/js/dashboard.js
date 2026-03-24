// dashboard.js

// ------------------------------
// Elements
// ------------------------------
const scoreForm = document.getElementById('scoreForm');
const scoreList = document.getElementById('scoreList');
const charitySelect = document.querySelector('#charitySelect'); // give select an ID in HTML
const messageBox = document.createElement('p');
messageBox.className = "mt-2 text-sm";

// Append message box below form
scoreForm.appendChild(messageBox);

// ------------------------------
// Scores Array
// ------------------------------
let scores = []; // This should come from backend via API fetch

// ------------------------------
// Score Form Submit
// ------------------------------
scoreForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const score = parseInt(e.target[0].value);
  const date = e.target[1].value;
  const charity = charitySelect.value;

  // Validation
  if (!score || !date) return showMessage("Please enter both score and date.", "text-red-600");
  if (score < 1 || score > 45) return showMessage("Score must be between 1 and 45.", "text-red-600");
  if (isFutureDate(date)) return showMessage("Date cannot be in the future.", "text-red-600");
  if (charity === "Select your charity") return showMessage("Please select a charity.", "text-red-600");

  // Keep only last 5 scores
  if (scores.length >= 5) scores.shift();
  scores.push({ score, date });

  renderScores();
  scoreForm.reset();
  showMessage("Score submitted successfully!", "text-green-600");

  // TODO: POST to backend API for persistence
  // fetch('/api/scores', { method: 'POST', body: JSON.stringify({score, date, charity}) })
});

// ------------------------------
// Render Scores
// ------------------------------
function renderScores() {
  scoreList.innerHTML = scores
    .slice().reverse()
    .map(s => `<li class="border-b py-2">${s.date}: <span class="font-semibold">${s.score}</span></li>`)
    .join('');
}

// ------------------------------
// Helper Functions
// ------------------------------
function showMessage(msg, className) {
  messageBox.textContent = msg;
  messageBox.className = `mt-2 text-sm ${className}`;
}

function isFutureDate(dateStr) {
  const inputDate = new Date(dateStr);
  const today = new Date();
  return inputDate > today;
}

// ------------------------------
// Fetch Charities (Placeholder for Backend)
// ------------------------------
async function fetchCharities() {
  // Example fetch
  // const res = await fetch('/api/charities');
  // const data = await res.json();
  const data = ["Charity A", "Charity B", "Charity C"]; // Mock
  charitySelect.innerHTML = `<option>Select your charity</option>`;
  data.forEach(c => {
    const option = document.createElement('option');
    option.value = c;
    option.textContent = c;
    charitySelect.appendChild(option);
  });
}

// Initial fetch
fetchCharities();
renderScores();