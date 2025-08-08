
const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  candidate: { type: String, required: true },
  voter: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

// Avoid OverwriteModelError
module.exports = mongoose.models.Vote || mongoose.model('Vote', voteSchema);





