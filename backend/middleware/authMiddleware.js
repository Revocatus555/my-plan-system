const jwt = require("jsonwebtoken");

// Kukagua kama mtumiaji ameingia kwenye mfumo
exports.verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Tafadhali ingia kwenye mfumo kwanza"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token si sahihi au muda wake umeisha"
        });
    }
};


// Kukagua mamlaka ya mtumiaji
exports.checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Huna ruhusa ya kufanya kitendo hiki"
            });
        }

        next();
    };
};