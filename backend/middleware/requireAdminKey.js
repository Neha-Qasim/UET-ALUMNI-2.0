// Blocks any request that does not send the secret key in its headers.
function requireAdminKey(req, res, next) {
    // If ADMIN_KEY is missing from .env, nobody gets in (safer than letting everybody in)
    if (!process.env.ADMIN_KEY || req.headers['x-admin-key'] !== process.env.ADMIN_KEY) {
        return res.status(401).json({ message: 'Not allowed' });
    }
    next();
}

module.exports = requireAdminKey;