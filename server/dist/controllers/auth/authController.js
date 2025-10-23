import { User } from "../../models/User.js";
import { registerSchema, OtpSchema, LoginSchema, } from "../../zodSchemas/auth.js";
import { generateOtp } from "../../utils/otp.js";
import { comparePassword, HashPassword } from "../../utils/hashPassword.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { sendMail } from "../../utils/nodemailer.js";
import { success } from "zod";
import { buildOtpHtml } from "../../utils/Mail.js";
dotenv.config();
export async function getOtp(req, res) {
    const parsed = OtpSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: parsed.error.flatten().fieldErrors,
        });
    }
    const { email } = parsed.data;
    try {
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No user found with this email",
            });
        }
        const otp = generateOtp();
        const hashedOtp = await HashPassword({ password: otp, saltRounds: 6 });
        user.CurrentOtp = hashedOtp;
        user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
        await user.save();
        console.log(`OTP for ${email}: ${otp}`);
        const html = buildOtpHtml(otp, 5);
        const mailInfo = await sendMail(email, "🔐 OTP Verification : UNICART - Wear Confidence😎", html);
        if (!mailInfo) {
            return res
                .status(500)
                .json({ success: false, message: "Failed to send OTP email" });
        }
        return res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
export async function register(req, res) {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: parsed.error.flatten().fieldErrors,
        });
    }
    const { firstName, lastName, email, password } = parsed.data;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists with this email",
            });
        }
        const hashedPassword = await HashPassword({ password, saltRounds: 12 });
        const newUser = new User({
            firstName,
            lastName,
            email,
            password: hashedPassword,
        });
        await newUser.save();
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
export async function login(req, res) {
    const parsed = LoginSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: parsed.error.flatten().fieldErrors,
        });
    }
    const { email, password, otp } = parsed.data;
    try {
        const user = await User.findOne({ email });
        if (!user)
            return res
                .status(404)
                .json({ success: false, message: "User does not exist" });
        if (!user.CurrentOtp ||
            !user.otpExpiresAt ||
            new Date() > user.otpExpiresAt) {
            return res
                .status(400)
                .json({ success: false, message: "OTP expired or invalid" });
        }
        const isValidOtp = await comparePassword({
            password: otp,
            hashedPassword: user.CurrentOtp,
        });
        if (!isValidOtp)
            return res.status(400).json({ success: false, message: "Invalid OTP" });
        user.CurrentOtp = null;
        user.otpExpiresAt = null;
        await user.save();
        const isValidPassword = await comparePassword({
            password,
            hashedPassword: user.password,
        });
        if (!isValidPassword)
            return res
                .status(400)
                .json({ success: false, message: "Invalid Password" });
        const token = jwt.sign({
            id: user._id,
            role: user.role,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
        }, process.env.JWT_SECRET_KEY, { expiresIn: "8d" });
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 1000 * 60 * 60,
            sameSite: "strict",
        });
        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                firstname: user.firstName,
                lastname: user.lastName,
                email: user.email,
                role: user.role,
            },
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}
export const logout = (req, res) => {
    res.clearCookie("token").status(200).json({
        success: true,
        message: "Logged out successfully",
    });
};
//# sourceMappingURL=authController.js.map