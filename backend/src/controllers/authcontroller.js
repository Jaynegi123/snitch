import userModel from "../models/usermodel.js";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";
import cookie from 'cookie-parser'

function sendTokenResponse(user, res, message) {
    const token = jwt.sign({ id: user._id },
        config.JWT_secret, { expiresIn: "7d" }
    );
    res.cookie("token", token)

    return res.status(200).json({
        message,
        token,
        user,
    });
}

export const register = async(req, res) => {
    const { email, contact, password, fullname, isSeller } = req.body;

    try {
        const existingUser = await userModel.findOne({
            $or: [{ email }, { contact }],
        });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        const user = await userModel.create({
            email,
            contact,
            password,
            fullname,
            role: isSeller ? "seller" : "buyer",
        });

        return sendTokenResponse(user, res, "User registered successfully");
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Registration failed" });
    }
};

export const login = async(req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }
        const ismatch = await user.comparePassword ? await user.comparePassword(password) : await user.coparepasword(password);
        if (!ismatch) {
            return res.status(400).json({
                message: "Invalid password or email"
            });
        }
        return sendTokenResponse(user, res, "User logged in successfully");
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Login failed" });
    }
};
export const googlecallback = async(req, res) => {
    try {
        const { id, displayName, emails } = req.user || {};
        const email = emails;

        if (!email) {
            return res.redirect("http://localhost:5173/login?error=no_email");
        }

        let user = await userModel.findOne({ email });
        if (!user) {
            user = await userModel.create({
                email,
                googleId: id,
                fullname: displayName,
                contact: "not_provided",
            });
        } else if (!user.googleId && id) {
            user.googleId = id;
            await user.save();
        }

        const token = jwt.sign({ id: user._id },
            config.JWT_secret, { expiresIn: "7d" }
        );

        res.cookie("token", token);
        return res.redirect("http://localhost:5173/login");
    } catch (error) {
        console.error("Google auth callback error:", error);
        return res.redirect("http://localhost:5173/login?error=oauth_failed");
    }
};

export const getMe = async(req, res) => {
    const user = req.user;
    res.status(200).json({
        message: "user fetched",
        success: true,
        user: {
            id: user._id,
            email: user.email,
            contact: user.contact,
            fullname: user.fullname,
            role: user.role
        }
    })
}