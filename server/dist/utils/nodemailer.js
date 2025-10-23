import nodemailer from 'nodemailer';
import dotenv from "dotenv";
import { success } from 'zod';
dotenv.config();
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
    }
});
transporter.verify((error, success) => {
    if (error) {
        console.log("SMTP connection failed", error);
    }
    else {
        console.log("SMTP server is ready to take messages");
    }
});
export const sendMail = async (to, subject, html) => {
    try {
        const info = await transporter.sendMail({
            from: `"Anuj" <${process.env.GMAIL_USER}>`,
            to,
            subject,
            html
        });
        return info;
    }
    catch (error) {
        console.log("sendMail error:", error);
        throw error;
    }
};
//# sourceMappingURL=nodemailer.js.map