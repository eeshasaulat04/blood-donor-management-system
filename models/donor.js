const mongoose = require('mongoose');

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

module.exports = mongoose.model('Donor', donorSchema);
