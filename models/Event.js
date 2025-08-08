// const mongoose = require('mongoose');

// const EventSchema = new mongoose.Schema({
//   title: String,
//   description: String,
//   date: Date,
//   isActive: { type: Boolean, default: true },
//   ratings: [Number],
//   participants: [String] // array of voter IDs or names
// });

// module.exports = mongoose.model('Event', EventSchema);
const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  isActive: { type: Boolean, default: true },
  rating: { type: Number, default: 0 },
  participants: [{ type: String }] // store participant names or IDs
});

module.exports = mongoose.model('Event', EventSchema);