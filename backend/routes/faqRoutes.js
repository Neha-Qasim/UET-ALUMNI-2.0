const express = require('express');
const { getFaqs, createFaq, updateFaq, deleteFaq } = require('../controllers/faqController');
const requireAdminKey = require('../middleware/requireAdminKey');

const router = express.Router();

router.get('/', getFaqs);
router.post('/', requireAdminKey, createFaq);
router.put('/:id', requireAdminKey, updateFaq);
router.delete('/:id', requireAdminKey, deleteFaq);

module.exports = router;