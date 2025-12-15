// authMiddleware.js - CORRECTED
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Get the full Authorization header string
    let token = req.headers.authorization;

    if (!token) {
        return res.status(403).json({ message: "No token provided" });
    }

    // 2. RECTIFICATION: Check for "Bearer " prefix and strip it
    if (token.startsWith('Bearer ')) {
        token = token.slice(7, token.length); // Remove 'Bearer ' (7 characters)
    } else {
        // If the header exists but isn't in Bearer format, reject
        return res.status(401).json({ message: "Invalid token format. Must be Bearer." });
    }

    // 3. Verify the cleaned token string
    try {
        // The result of verify() is the decoded payload, which is useful later.
        // We'll store it on the request object.
        const decoded = jwt.verify(token, process.env.JWT_SECRET); 
        req.user = decoded; // Store decoded user info (like user ID) for downstream routes
        next();
    } catch (error) {
        // This catches failure due to expired, invalid, or malformed signature
        res.status(401).json({ message: "Invalid or expired token" });
    }
}