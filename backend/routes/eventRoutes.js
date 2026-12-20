const express = require('express');
const { getEvents, getEventBySlug, createEvent, updateEvent, deleteEvent } = require('../controllers/eventController');
const requireAdminKey = require('../middleware/requireAdminKey');

const router = express.Router();

router.get('/', getEvents);
router.get('/:slug', getEventBySlug);
router.post('/', requireAdminKey, createEvent);
router.put('/:slug', requireAdminKey, updateEvent);
router.delete('/:slug', requireAdminKey, deleteEvent);

module.exports = router;