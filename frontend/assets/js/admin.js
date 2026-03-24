// admin.js

// ------------------------------
// Mock Data (to be replaced by backend fetch)
// ------------------------------
let users = [
  { name: "John Doe", email: "john@example.com", subscription: "Active" },
  { name: "Jane Smith", email: "jane@example.com", subscription: "Inactive" },
  { name: "Mike Brown", email: "mike@example.com", subscription: "Active" }
];

let winnerSubmissions = [
  { user: "John Doe", screenshot: "screenshot1.png", status: "Pending" },
  { user: "Jane Smith", screenshot: "screenshot2.png", status: "Pending" }
];

let charities = ["Charity A", "Charity B"];

// ------------------------------
// Elements
// ------------------------------
const userTableBody = document.getElementById('userTableBody');
const winnerTableBody = document.getElementById('winnerTableBody');
const drawBtn = document.getElementById('runDrawBtn');
const drawResults = document.getElementById('drawResults');
const charityInput = document.getElementById('charityInput');
const charityList = document.getElementById('charityList');

// ------------------------------
// Render Users
// ------------------------------
function renderUsers() {
  userTableBody.innerHTML = users.map((u, idx) => `
    <tr>
      <td class="border px-4 py-2">${u.name}</td>
      <td class="border px-4 py-2">${u.email}</td>
      <td class="border px-4 py-2 ${u.subscription === 'Active' ? 'text-green-600' : 'text-red-600'}">${u.subscription}</td>
      <td class="border px-4 py-2">
        <button class="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600" onclick="editUser(${idx})">Edit</button>
      </td>
    </tr>
  `).join('');
}

// Edit User Subscription with Validation
function editUser(idx) {
  const newStatus = prompt(`Change subscription for ${users[idx].name} (Active/Inactive):`, users[idx].subscription);
  if(!newStatus) return;
  const validStatus = ["Active", "Inactive"];
  if(!validStatus.includes(newStatus)) return alert("Invalid subscription status.");
  users[idx].subscription = newStatus;
  renderUsers();

  // TODO: Update backend
  // fetch(`/api/users/${users[idx].id}`, { method: 'PATCH', body: JSON.stringify({subscription: newStatus}) })
}

// ------------------------------
// Render Winners
// ------------------------------
function renderWinners() {
  winnerTableBody.innerHTML = winnerSubmissions.map((w, idx) => `
    <tr>
      <td class="border px-4 py-2">${w.user}</td>
      <td class="border px-4 py-2"><a href="assets/images/${w.screenshot}" target="_blank" class="text-blue-500 hover:underline">View</a></td>
      <td class="border px-4 py-2">${w.status}</td>
      <td class="border px-4 py-2">
        <button class="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600" onclick="approveWinner(${idx})">Approve</button>
        <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" onclick="rejectWinner(${idx})">Reject</button>
      </td>
    </tr>
  `).join('');
}

// Approve / Reject Winner
function approveWinner(idx) { winnerSubmissions[idx].status = "Approved"; renderWinners(); /* TODO: Update backend */ }
function rejectWinner(idx) { winnerSubmissions[idx].status = "Rejected"; renderWinners(); /* TODO: Update backend */ }

// ------------------------------
// Render Charities
// ------------------------------
function renderCharities() {
  charityList.innerHTML = charities.map(c => `<li class="border px-3 py-2 rounded">${c}</li>`).join('');
}

// Add Charity
charityInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') e.preventDefault(); });
document.getElementById('addCharityBtn').addEventListener('click', () => {
  const val = charityInput.value.trim();
  if(!val) return alert("Enter a charity name.");
  if(charities.includes(val)) return alert("Charity already exists.");
  charities.push(val);
  charityInput.value = '';
  renderCharities();
  // TODO: POST to backend
});

// ------------------------------
// Draw Logic (Skeleton PRD Ready)
// ------------------------------
drawBtn.addEventListener('click', () => {
  // Example: Fetch all active users from backend
  // const users = await fetch('/api/users?subscription=active')

  // Placeholder logic: 50% chance of winning
  const winners5 = [];
  const winners4 = [];
  const winners3 = [];

  users.forEach(u => {
    const rand = Math.random();
    if(rand > 0.8) winners5.push(u.name);
    else if(rand > 0.5) winners4.push(u.name);
    else if(rand > 0.2) winners3.push(u.name);
  });

  // Display Draw Results
  drawResults.innerHTML = `
    <p class="font-semibold text-green-600">5-Number Match Winners: ${winners5.join(', ') || 'None'}</p>
    <p class="font-semibold text-yellow-600">4-Number Match Winners: ${winners4.join(', ') || 'None'}</p>
    <p class="font-semibold text-orange-600">3-Number Match Winners: ${winners3.join(', ') || 'None'}</p>
  `;

  // TODO: Send winners to backend for persistent record, jackpot handling, and payout
});

// ------------------------------
// Initial Render
// ------------------------------
renderUsers();
renderWinners();
renderCharities();