import jwt from 'jsonwebtoken';
import userModel from '../models/usermodel.js';
import { config } from '../config/config.js';



export const auththenticateuser = async(req, res, next) => {
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, config.JWT_secret);
        const user = await userModel.findById(decoded.id || decoded._id);

        if (!user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        req.user = user;
        next();
    } catch (error) {
        console.log(error)
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
};

export const auththenticate = async(req, res, next) => {
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Authentication token missing. Please login or provide a Bearer token."
        });
    }

    try {
        const decoded = jwt.verify(token, config.JWT_secret);

        const user = await userModel.findById(decoded.id || decoded._id);

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        if (user.role !== "seller") {
            return res.status(403).json({
                message: "Forbidden: Only sellers can access this route"
            });
        }

        req.user = user;
        next();
    } catch (err) {
        console.error("Authentication error:", err.message);
        return res.status(401).json({
            message: "Unauthorized access: Invalid or expired token"
        });
    }
};