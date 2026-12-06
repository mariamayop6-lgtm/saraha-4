import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.mariamayop6@gmail.com,
    pass: process.env.123456@MR_m,
  },
});

export async function sendEmail(to, subject, text, html) {
  if (!to || !subject || (!text && !html)) {
    throw new Error("Missing required email fields: to, subject, and text or html.");
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || `"saraha-app" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      text,
      ...(html ? { html } : {}),
    });

    return info;
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}