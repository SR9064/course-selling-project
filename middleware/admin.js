const jwt = require("jsonwebtoken");
const { JWT_ADMIN_PASSWORD } = require("../config");
const { adminModel } = require("../db");

// Verifies any valid admin token (superadmin OR staff)
function adminMiddleware(req, res, next) {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.status(401).json({ message: "JWT missing" });
    }

    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, JWT_ADMIN_PASSWORD);
        req.userId = decoded.id;
        req.role = decoded.role;
        next();
    } catch (err) {
        return res.status(403).json({ message: "You are not signed in" });
    }
}

// Verifies the token belongs to a superadmin specifically — use for staff management routes
async function superAdminMiddleware(req, res, next) {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.status(401).json({ message: "JWT missing" });
    }

    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, JWT_ADMIN_PASSWORD);

        // Re-check role against the DB (not just the token) in case role was
        // changed/downgraded after the token was issued
        const admin = await adminModel.findById(decoded.id);
        if (!admin || admin.role !== "superadmin") {
            return res.status(403).json({ message: "Super admin access required" });
        }

        req.userId = decoded.id;
        req.role = admin.role;
        next();
    } catch (err) {
        return res.status(403).json({ message: "You are not signed in" });
    }
}

module.exports = { adminMiddleware, superAdminMiddleware };
