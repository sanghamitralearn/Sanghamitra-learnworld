const jwt = require('jsonwebtoken');
const User = require('../model/userSchema');

const authenticate = async (req, res, next) => {
    try {
        if (!req.session || !req.session.userId) {
            return res.status(401).json({ error: 'Unauthorized: No session provided' });
        }

        const rootUser = await User.findById(req.session.userId);
        if (!rootUser) {
            return res.status(401).json({ error: 'Unauthorized: No session provided' });
        }

        req.rootUser = rootUser;
        req.userID = rootUser._id;

        next();
    } catch (err) {
        // Never log the request or user object: both can carry personal data.
        console.error('[authenticate] session lookup failed:', err.message);
        res.status(401).json({ error: 'Unauthorized: No session provided' });
    }
};

module.exports = authenticate;
