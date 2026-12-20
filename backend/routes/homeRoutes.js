const express = require('express');
const { getHome, updateHome } = require('../controllers/homeController');
const requireAdminKey = require('../middleware/requireAdminKey');

const router = express.Router();

router.get('/', getHome);
router.put('/', requireAdminKey, updateHome);

module.exports = router;