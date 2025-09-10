// File: app/api/send-email/route.js
import nodemailer from "nodemailer";
export async function POST(req) {
    try {
        // Add explicit parsing for the request body
        const body = await req.json();
        const { name, email, subject, message } = body;
        console.log("API called");

        // Check required fields
        if (!name || !email || !message) {
            return new Response(
                JSON.stringify({ message: "Name, email and message are required" }),
                {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                }
            );
        }
        // Create a Nodemailer transporter - using simple auth first for testing
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT || "587"),
            secure: false, // Force this to false for troubleshooting
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
            tls: {
                rejectUnauthorized: false, // Important for troubleshooting
            },
            debug: true
        });
        // Define the email options - simplified for testing
        const mailOptions = {
            from: process.env.SMTP_FROM_EMAIL,
            to: process.env.SMTP_TO_EMAIL,
            subject: subject || "New Contact Form Submission",
            text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
        };
        console.log("Attempting to send email with config:", {
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            user: process.env.SMTP_USER,
            fromEmail: process.env.SMTP_FROM_EMAIL,
            toEmail: process.env.SMTP_TO_EMAIL
        });
        // Send the email
        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent successfully:", info.messageId);
        // Return proper JSON response
        return new Response(
            JSON.stringify({
                success: true,
                message: "Email sent successfully"
            }),
            {
                status: 200,
                headers: { "Content-Type": "application/json" }
            }
        );
    } catch (error) {
        // Log the full error for debugging
        console.error("Failed to send email:", error);

        // Return a proper JSON error response
        return new Response(
            JSON.stringify({
                success: false,
                message: "Failed to send email",
                error: error.message
            }),
            {
                status: 500,
                headers: { "Content-Type": "application/json" }
            }
        );
    }
}