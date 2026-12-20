// A Mongoose "model" describes what one document in the "events" collection looks like.
const mongoose = require('mongoose');

// The text of an event page is a list of small "blocks" (heading, paragraph, list ...)
// so React can draw each one with the same HTML tag the original page used.
const blockSchema = new mongoose.Schema(
  {
    type: { type: String, required: true }, // subheading | paragraph | list | summary | highlight | label
    className: String,                       // original CSS class (only for sub-headings)
    text: String,
    label: String,                           // used by "highlight"
    items: [{ label: String, text: String, value: String }], // used by "list" and "summary"
  },
  { _id: false }
);

const imageSchema = new mongoose.Schema(
  {
    thumbnail: String, // small picture shown in the gallery
    fullImage: String, // big picture (empty when the original ZIP did not contain it)
    alt: String,
  },
  { _id: false }
);

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true }, // used in the URL: /events/<slug>
  eventDate: Date,
  location: String,   // only filled when the original page states it
  category: String,
  coverImage: String, // picture shown on the event card
  detailsHeading: String,
  detailsHeadingClass: String,
  content: [blockSchema],
  galleryHeading: String,
  galleryHeadingTag: String,
  gallerySubheading: String,
  galleryItemClass: String, // bootstrap classes the original gave each gallery picture
  galleryImages: [imageSchema],
});

module.exports = mongoose.model('Event', eventSchema);
