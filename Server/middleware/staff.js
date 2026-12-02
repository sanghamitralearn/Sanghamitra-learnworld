// Access to the admin area. Must run after authenticate.
//
// - admin: real data, or fictional data while the admin's "Demo mode" switch is on
//   (the client then sends X-Demo-Mode: 1 with every request).
// - demo:  read-only, and ALWAYS fictional data. The server decides this from the account's role,
//   so a demo login can never reach a real record, whatever URL or header it sends.
// - anyone else: 403.
function requireStaff(req, res, next) {
    if (!req.rootUser) return res.status(401).json({ error: 'Unauthorized: No session provided' });
    const { role } = req.rootUser;
    if (role !== 'admin' && role !== 'demo') {
        return res.status(403).json({ error: 'Forbidden: Admin access required' });
    }
    req.demo = role === 'demo' || req.get('x-demo-mode') === '1';
    res.set('X-Demo-Mode', req.demo ? '1' : '0');
    next();
}

module.exports = { requireStaff };
