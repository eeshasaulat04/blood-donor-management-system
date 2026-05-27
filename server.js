const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('frontend'));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/blooddonordb')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Donor Schema
const donorSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  age:        { type: Number, required: true },
  phone:      { type: String, required: true },
  email:      { type: String },
  gender:     { type: String },
  bloodGroup: { type: String, required: true },
  city:       { type: String, required: true },
  createdAt:  { type: Date, default: Date.now }
});

const Donor = mongoose.model('Donor', donorSchema);

// User Schema (for login)
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ['admin', 'user'], default: 'user' }
});

const User = mongoose.model('User', userSchema);

// Seed default admin + user accounts on startup
async function seedUsers() {
  const count = await User.countDocuments();
  if (count === 0) {
    const adminPass = await bcrypt.hash('admin123', 10);
    const userPass  = await bcrypt.hash('user123', 10);
    await User.insertMany([
      { username: 'admin', password: adminPass, role: 'admin' },
      { username: 'user',  password: userPass,  role: 'user'  }
    ]);
    console.log('Default accounts created — admin/admin123 and user/user123');
  }
}
seedUsers();

// ── AUTH ──────────────────────────────────────────────
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  res.json({ role: user.role, username: user.username });
});

// ── DONORS ────────────────────────────────────────────
// Get all donors
app.get('/api/donors', async (req, res) => {
  const donors = await Donor.find().sort({ createdAt: -1 });
  res.json(donors);
});

// Add donor (admin only — enforced on frontend)
app.post('/api/donors', async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();
    res.status(201).json(donor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete donor (admin only)
app.delete('/api/donors/:id', async (req, res) => {
  try {
    await Donor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Donor deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
