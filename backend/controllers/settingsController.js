const SiteSettings = require('../models/SiteSettings');

// GET /api/settings
async function getSettings(req, res) {
  try {
    const settings = await SiteSettings.findOne();
    if (!settings) return res.status(404).json({ message: 'Settings not found' });
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// PUT /api/settings
async function updateSettings(req, res) {
  try {
    const settings = await SiteSettings.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(settings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getSettings, updateSettings };
