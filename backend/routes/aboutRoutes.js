const express = require('express');
const { getAbout, updateAbout } = require('../controllers/aboutController');
const requireAdminKey = require('../middleware/requireAdminKey');

const router = express.Router();

router.get('/', getAbout);
router.put('/', requireAdminKey, updateAbout);

module.exports = router;