// Entry point of the backend. Run with:  npm start
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Only our own website may call this API from a browser
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
// Reject huge request bodies (10 kilobytes is plenty for us)
app.use(express.json({ limit: '10kb' }));

app.use('/api/home', require('./routes/homeRoutes'));
app.use('/api/about', require('./routes/aboutRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/faqs', require('./routes/faqRoutes'));
app.use('/api/settings', require('./routes/settingsRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));

app.get('/', (req, res) => res.send('UET Taxila Alumni API is running'));

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});