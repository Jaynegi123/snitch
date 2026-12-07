import { Router } from "express";
import { validateRegister } from "../validator/authvalidator.js";
import { login, register, googlecallback, getMe } from "../controllers/authcontroller.js";
import { validateLogin } from "../validator/authvalidator.js";
import { auththenticateuser } from "../middlewares/authmiddleware.js";
import passport from "passport";

const router = Router();

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.get('/me', auththenticateuser, getMe);
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get("/google/callback", passport.authenticate("google", { session: false, failureRedirect: "http://localhost:5173/login" }), googlecallback);

export default router;