
// const express = require('express');
// const router = express.Router();
// const Event = require('../models/event');

// // Create event
// router.post('/', async (req, res) => {
//   try {
//     const event = new Event(req.body);
//     await event.save();
//     res.status(201).json(event);
//   } catch (err) {
//     res.status(500).send('Error creating event');
//   }
// });

// // Read all events
// router.get('/', async (req, res) => {
//   const events = await Event.find();
//   res.json(events);
// });

// // Get event by ID
// router.get('/:id', async (req, res) => {
//   const event = await Event.findById(req.params.id);
//   if (!event) return res.status(404).send('Event not found');
//   res.json(event);
// });

// // Update event
// router.put('/:id', async (req, res) => {
//   const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   if (!updated) return res.status(404).send('Event not found');
//   res.json(updated);
// });

// // Delete event
// router.delete('/:id', async (req, res) => {
//   const deleted = await Event.findByIdAndDelete(req.params.id);
//   if (!deleted) return res.status(404).send('Event not found');
//   res.json({ message: 'Deleted successfully' });
// });

// // Rate event
// router.post('/:id/rate', async (req, res) => {
//   const { rating } = req.body;
//   const event = await Event.findById(req.params.id);
//   if (!event) return res.status(404).send('Event not found');
//   event.rating = rating;
//   await event.save();
//   res.json(event);
// });

// // Participate in event
// router.post('/:id/participate', async (req, res) => {
//   const { participant } = req.body;
//   const event = await Event.findById(req.params.id);
//   if (!event) return res.status(404).send('Event not found');
//   event.participants.push(participant);
//   await event.save();
//   res.json(event);
// });

// // Toggle active/inactive
// router.post('/:id/toggle', async (req, res) => {
//   const event = await Event.findById(req.params.id);
//   if (!event) return res.status(404).send('Event not found');
//   event.isActive = !event.isActive;
//   await event.save();
//   res.json(event);
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const Event = require('../models/event');

// Create event
router.post('/', async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(500).send('Error creating event');
  }
});

// Read all events
router.get('/', async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Get event by ID
router.get('/:id', async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).send('Event not found');
  res.json(event);
});

// Update event
router.put('/:id', async (req, res) => {
  const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).send('Event not found');
  res.json(updated);
});

// Delete event
router.delete('/:id', async (req, res) => {
  const deleted = await Event.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).send('Event not found');
  res.json({ message: 'Deleted successfully' });
});

// Rate event
router.post('/:id/rate', async (req, res) => {
  const { rating } = req.body;
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).send('Event not found');
    
    // Add the new rating to the event's ratings array
    event.ratings.push(rating);

    // Save the event with the new rating
    await event.save();

    // Calculate the average rating
    const averageRating = event.ratings.reduce((a, b) => a + b, 0) / event.ratings.length;
    res.json({ averageRating });
  } catch (err) {
    res.status(500).send('Error rating event');
  }
});

// Participate in event
router.post('/:id/participate', async (req, res) => {
  const { participant } = req.body;
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).send('Event not found');
  event.participants.push(participant);
  await event.save();
  res.json(event);
});

// Toggle active/inactive
router.post('/:id/toggle', async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).send('Event not found');
  event.isActive = !event.isActive;
  await event.save();
  res.json(event);
});

module.exports = router;
