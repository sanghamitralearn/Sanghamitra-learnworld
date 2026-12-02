// Must run after authenticate. A missing user is 401 (not logged in); a non-admin is 403.
const requireAdmin = (req, res, next) => {
    if (!req.rootUser) {
        return res.status(401).json({ error: 'Unauthorized: No session provided' });
    }
    if (req.rootUser.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden: Admin access required' });
    }
    next();
};

module.exports = requireAdmin;
