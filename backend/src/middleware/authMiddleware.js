
const jwt = require('jsonwebtoken');

// AUTHENTICATION: Is there a valid token?
function requireAuth(req, res, next) {
    const [type, token] = (
        req.headers.authorization || ''
    ).split(' ');

    if (type !== 'Bearer' || !token) {
        return res.status(401).json({
            message: 'Login required'
        });
    }

    try {
        req.user = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

    } catch (err) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }

    next();
}

// AUTHORIZATION: Does the user have an allowed role?
function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: 'Access denied'
            });
        }

        next();
    };
}

module.exports = {
    requireAuth,
    requireRole
};
