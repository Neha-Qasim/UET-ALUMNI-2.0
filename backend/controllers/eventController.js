// Controllers hold the logic of each route: they talk to MongoDB through the model.
const Event = require('../models/Event');

// GET /api/events  -> all events, newest first
async function getEvents(req, res) {
  try {
    const events = await Event.find().sort({ eventDate: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// GET /api/events/:slug  -> one event
async function getEventBySlug(req, res) {
  try {
    const event = await Event.findOne({ slug: req.params.slug });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// POST /api/events  -> create
async function createEvent(req, res) {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// PUT /api/events/:slug  -> update
async function updateEvent(req, res) {
  try {
    const event = await Event.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// DELETE /api/events/:slug  -> delete
async function deleteEvent(req, res) {
  try {
    const event = await Event.findOneAndDelete({ slug: req.params.slug });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { getEvents, getEventBySlug, createEvent, updateEvent, deleteEvent };
