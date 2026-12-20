// Allows each visitor (IP address) only 20 chatbot requests per 10 minutes.
const hits = {};
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;

function chatLimiter(req, res, next) {
    const now = Date.now();
    const ip = req.ip;

    hits[ip] = (hits[ip] || []).filter((time) => now - time < WINDOW_MS);
    if (hits[ip].length >= MAX_REQUESTS) {
        return res.status(429).json({ message: 'Too many questions. Please wait a few minutes and try again.' });
    }
    hits[ip].push(now);
    next();
}

module.exports = chatLimiter;