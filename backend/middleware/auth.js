import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        // Read token from headers (support both ways)
        const token =
            req.headers.token ||
            req.headers.authorization?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized. Please login again."
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded || !decoded.id) {
            return res.status(401).json({
                success: false,
                message: "Invalid token. Please login again."
            });
        }

        // Add userId for controllers
        req.body.userId = decoded.id;

        next();

    } catch (error) {
        console.log("AUTH ERROR:", error.message);
        return res.status(401).json({
            success: false,
            message: "Authentication failed. Invalid or expired token."
        });
    }
};

export default authMiddleware;
