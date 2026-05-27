const API = 'http://localhost:3000/api';

// ── LOGIN ─────────────────────────────────────────────
async function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const error    = document.getElementById('error');

  if (!username || !password) {
    error.textContent = 'Please enter username and password.';
    return;
  }

  try {
    const res  = await fetch(`${API}/login`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ username, password })
    });
    const data = await res.json();

    if (!res.ok) {
      error.textContent = data.message || 'Login failed.';
      return;
    }

    sessionStorage.setItem('role',     data.role);
    sessionStorage.setItem('username', data.username);

    window.location.href = data.role === 'admin' ? 'admin.html' : 'user.html';
  } catch (err) {
    error.textContent = 'Could not connect to server.';
  }
}

// ── LOGOUT ────────────────────────────────────────────
function logout() {
  sessionStorage.clear();
  window.location.href = 'login.html';
}

// ── LOAD DONORS ───────────────────────────────────────
let allDonors = [];

async function loadDonors() {
  // Redirect if not logged in
  if (!sessionStorage.getItem('role')) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const res    = await fetch(`${API}/donors`);
    allDonors    = await res.json();
    renderDonors(allDonors);
  } catch (err) {
    console.error('Failed to load donors:', err);
  }
}

// ── RENDER TABLE ──────────────────────────────────────
function renderDonors(donors) {
  const tbody  = document.getElementById('donorTable');
  const isAdmin = sessionStorage.getItem('role') === 'admin';

  if (!tbody) return;

  if (donors.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${isAdmin ? 8 : 5}" class="text-center text-muted">No donors found.</td></tr>`;
    return;
  }

  tbody.innerHTML = donors.map(d => `
    <tr>
      <td>${d.name}</td>
      <td>${d.age}</td>
      <td>${d.phone}</td>
      ${isAdmin ? `<td>${d.email || '—'}</td><td>${d.gender || '—'}</td>` : ''}
      <td><span class="badge bg-danger">${d.bloodGroup}</span></td>
      <td>${d.city}</td>
      ${isAdmin ? `<td><button class="btn btn-sm btn-outline-danger" onclick="deleteDonor('${d._id}')">Delete</button></td>` : ''}
    </tr>
  `).join('');
}

// ── ADD DONOR (admin) ─────────────────────────────────
async function addDonor() {
  const fields = ['name', 'age', 'phone', 'email', 'gender', 'bloodGroup', 'city'];
  const data   = {};
  fields.forEach(f => {
    const el = document.getElementById(f);
    if (el) data[f] = el.value.trim();
  });

  if (!data.name || !data.age || !data.phone || !data.bloodGroup || !data.city) {
    alert('Please fill in Name, Age, Phone, Blood Group, and City.');
    return;
  }

  try {
    const res = await fetch(`${API}/donors`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(data)
    });

    if (!res.ok) {
      const err = await res.json();
      alert('Error: ' + err.message);
      return;
    }

    // Clear fields
    fields.forEach(f => {
      const el = document.getElementById(f);
      if (el) el.value = '';
    });

    loadDonors();
  } catch (err) {
    alert('Could not connect to server.');
  }
}

// ── DELETE DONOR (admin) ──────────────────────────────
async function deleteDonor(id) {
  if (!confirm('Delete this donor?')) return;

  try {
    await fetch(`${API}/donors/${id}`, { method: 'DELETE' });
    loadDonors();
  } catch (err) {
    alert('Could not connect to server.');
  }
}

// ── SEARCH / FILTER (user) ────────────────────────────
function filterDonors() {
  const query = document.getElementById('search').value.toLowerCase();
  const filtered = allDonors.filter(d =>
    d.name.toLowerCase().includes(query)      ||
    d.bloodGroup.toLowerCase().includes(query) ||
    d.city.toLowerCase().includes(query)
  );
  renderDonors(filtered);
}

// ── ENTER KEY on login ────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('username')) login();
});
