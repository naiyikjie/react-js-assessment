const nodemailer = require("nodemailer");

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendForgotPasswordEmail(email, temporaryPassword) {
    const mailOptions = {
      from: process.env.EMAIL,
      to: email,
      subject: "Forgot Password",
      html: `
        <h2>Password Reset Request</h2>
        <p>Your temporary password is: <strong>${tempPassword}</strong></p>
        <p>Please login and change your password immediately.</p>
        <p>This password will expire in 24 hours.</p>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      return { success: true };
    } catch (error) {
      console.error("Error sending email:", error);
      return { success: false, error: "Failed to send email" };
    }
  }
}

module.exports = new EmailService();
