// Entry point of the backend. Run with:  npm start
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Render puts a proxy in front of our app; this lets us see each visitor's real IP address
app.set('trust proxy', 1);

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));

app.use('/api/home', require('./routes/homeRoutes'));
app.use('/api/about', require('./routes/aboutRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/faqs', require('./routes/faqRoutes'));
app.use('/api/settings', require('./routes/settingsRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));
// (your teammate adds their own  app.use('/api/...')  lines here)

// Unknown /api addresses get a JSON error
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));

// Serve the built React website
const distFolder = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(distFolder));

// Every other address gets the React app (React Router shows the right page)
app.get('*', (req, res) => {
  res.sendFile(path.join(distFolder, 'index.html'));
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});