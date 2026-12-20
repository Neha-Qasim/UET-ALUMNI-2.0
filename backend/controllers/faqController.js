const FAQ = require('../models/FAQ');

// GET /api/faqs  -> all FAQs in display order
async function getFaqs(req, res) {
  try {
    const faqs = await FAQ.find().sort({ displayOrder: 1 });
    res.json(faqs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// POST /api/faqs
async function createFaq(req, res) {
  try {
    const faq = await FAQ.create(req.body);
    res.status(201).json(faq);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// PUT /api/faqs/:id
async function updateFaq(req, res) {
  try {
    const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!faq) return res.status(404).json({ message: 'FAQ not found' });
    res.json(faq);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// DELETE /api/faqs/:id
async function deleteFaq(req, res) {
  try {
    const faq = await FAQ.findByIdAndDelete(req.params.id);
    if (!faq) return res.status(404).json({ message: 'FAQ not found' });
    res.json({ message: 'FAQ deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { getFaqs, createFaq, updateFaq, deleteFaq };
