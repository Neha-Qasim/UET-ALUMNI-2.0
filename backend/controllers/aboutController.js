const About = require('../models/About');

// GET /api/about
async function getAbout(req, res) {
  try {
    const about = await About.findOne();
    if (!about) return res.status(404).json({ message: 'About content not found' });
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// PUT /api/about
async function updateAbout(req, res) {
  try {
    const about = await About.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(about);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getAbout, updateAbout };
