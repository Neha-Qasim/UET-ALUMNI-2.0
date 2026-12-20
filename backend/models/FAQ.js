const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true }, // small piece of HTML (some answers have lists and links)
  category: String,
  displayOrder: { type: Number, default: 0 }, // 1, 2, 3 ... decides the order on the page
});

module.exports = mongoose.model('FAQ', faqSchema);
