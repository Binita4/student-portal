const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

    try {

        // Get token from request header
        const token = req.header("Authorization");

        // Check if token exists
        if (!token) {
            return res.status(401).json({
                message: "Access Denied. No Token Provided."
            });
        }

        // Remove "Bearer " from the token
        const jwtToken = token.replace("Bearer ", "");

        // Verify token
        const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET);

        // Save student id in request
        req.student = decoded;

        // Move to the next function
        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid Token"
        });

    }

};

module.exports = auth;