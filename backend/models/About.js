const mongoose = require('mongoose');

// The About page is a title + several sections (Introduction, Role and Activities, ...)
const sectionSchema = new mongoose.Schema(
  {
    heading: String,
    className: String,      // original CSS class of the heading
    paragraphs: [String],
    items: [String],        // bullet points (only the "Objectives" section has them)
  },
  { _id: false }
);

const aboutSchema = new mongoose.Schema({
  pageTitle: String,
  sections: [sectionSchema],
});

module.exports = mongoose.model('About', aboutSchema);
