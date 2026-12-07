import express from "express";
import morgan from "morgan";
import authRouter from './routes/authroute.js';
import cookieParser from "cookie-parser";
import cors from "cors";
import passport from 'passport'
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import productrouter from "./routes/productroute.js";
import cartrouter from "./routes/cartrouter.js"



const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PUT", "OPTIONS"],
    credentials: true
}));

app.use(passport.initialize());

passport.use(new GoogleStrategy({
    clientID: process.env.googleclientid || process.env.GOOGLE_CLIENT_ID || "GOOGLE_CLIENT_ID",
    clientSecret: process.env.googleclientsecret || process.env.GOOGLE_CLIENT_SECRET || "GOOGLE_CLIENT_SECRET",
    callbackURL: process.env.GOOGLE_CALLBACK_URL || "http://localhost:3000/api/auth/google/callback"
}, (accessToken, refreshToken, profile, done) => {
    return done(null, profile);
}));


app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
    res.json({
        message: "Server is running",
    });
});

app.use("/api/auth", authRouter);
app.use('/api/products', productrouter);
app.use('/api/cart',cartrouter);

// Global error handler
app.use((err, req, res, next) => {
    console.error("Global error handler:", err);
    if (err.name === "MulterError") {
        return res.status(400).json({
            success: false,
            message: `File upload error: ${err.message}`
        });
    }
    return res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

export default app;