const mongoose = require('mongoose');

const homePageSchema = new mongoose.Schema({
  // Big picture slider at the top ("hero")
  slides: [
    {
      image: String,
      alt: String,
      title: String,
      link: String,
      linkTitle: String,
      _id: false,
    },
  ],
  history: { heading: String, intro: String, paragraphs: [String] },
  reunionsHeading: String,
  featuredEventSlugs: [String], // slugs of the events shown under "Alumni Reunions"
  viewAllText: String,
  statistics: {
    heading: String,
    intro: String,
    items: [{ number: String, label: String, _id: false }],
  },
  donations: { heading: String, intro: String, details: [String] },
  disclaimer: String,
});

module.exports = mongoose.model('HomePage', homePageSchema);
