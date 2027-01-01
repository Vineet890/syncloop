const jwt = require('jsonwebtoken');

const JWT_SECRET = require('../config/jwt');

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.status(401).json({ error: "Access Denied. No token provided." });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(401).json({ error: "Invalid or expired session. Please sign in again." });
        req.user = user; 
        next();
    });
};

module.exports = authenticateToken;
