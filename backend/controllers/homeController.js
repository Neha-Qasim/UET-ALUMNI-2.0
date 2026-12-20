const HomePage = require('../models/HomePage');
const Event = require('../models/Event');

// GET /api/home -> home page content + the events chosen for "Alumni Reunions"
async function getHome(req, res) {
  try {
    const home = await HomePage.findOne();
    if (!home) return res.status(404).json({ message: 'Home page content not found' });

    const featuredEvents = await Event.find({ slug: { $in: home.featuredEventSlugs } }).sort({ eventDate: -1 });
    res.json({ ...home.toObject(), featuredEvents });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// PUT /api/home -> change the home page content (there is only one home page document)
async function updateHome(req, res) {
  try {
    const home = await HomePage.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(home);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getHome, updateHome };
