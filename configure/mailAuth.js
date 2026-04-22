import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const emailUser =
    (
        process.env.EMAIL_ID ||
        process.env.EMAIL_USER ||
        process.env.email_user ||
        ""
    ).trim();
const emailPass =
    (
        process.env.EMAIL_PASS ||
        process.env.email_pass ||
        ""
    ).replace(/\s+/g, "");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: emailUser,
        pass: emailPass
    }
});

export const sendVerificationEmail = async (to, subject, text) => {
    if (!emailUser || !emailPass) {
        throw new Error("Email configuration is missing. Set EMAIL_ID and EMAIL_PASS in your .env file.");
    }

    return transporter.sendMail({
        from: emailUser,
        to,
        subject,
        text
    });
};

export default transporter;
