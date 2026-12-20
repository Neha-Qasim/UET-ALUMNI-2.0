const express = require('express');
const { getSettings, updateSettings } = require('../controllers/settingsController');
const requireAdminKey = require('../middleware/requireAdminKey');

const router = express.Router();

router.get('/', getSettings);
router.put('/', requireAdminKey, updateSettings);

module.exports = router;