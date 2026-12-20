// Content that appears on EVERY page: the header title and the footer.
const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({ text: String, url: String, newTab: Boolean }, { _id: false });

const siteSettingsSchema = new mongoose.Schema({
  associationName: String,
  universityName: String,
  logo: String,
  navLinks: [{ text: String, path: String, _id: false }],
  contactTitle: String,
  contactPerson: String,
  email: String,
  phone: String,
  quickLinksTitle: String,
  quickLinks: [linkSchema],
  externalLinksTitle: String,
  externalLinks: [linkSchema],
  socialTitle: String,
  socialLinks: [{ name: String, url: String, iconClass: String, color: String, _id: false }],
  copyrightText: String,
});

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
