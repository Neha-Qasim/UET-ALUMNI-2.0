// Puts the REAL content of the original website into MongoDB.
// Run once with:  npm run seed      (running it again resets the data)
require('dotenv').config();
const mongoose = require('mongoose');
const data = require('./data/seedData.json');

const HomePage = require('./models/HomePage');
const About = require('./models/About');
const Event = require('./models/Event');
const FAQ = require('./models/FAQ');
const SiteSettings = require('./models/SiteSettings');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected, clearing old data...');

  await Promise.all([HomePage.deleteMany(), About.deleteMany(), Event.deleteMany(), FAQ.deleteMany(), SiteSettings.deleteMany()]);

  await HomePage.create(data.home);
  await About.create(data.about);
  await Event.insertMany(data.events);
  await FAQ.insertMany(data.faqs);
  await SiteSettings.create(data.settings);

  console.log(`Seeded: ${data.events.length} events, ${data.faqs.length} FAQs, home, about, settings`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('Seeding failed:', error.message);
  process.exit(1);
});
