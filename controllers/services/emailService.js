const nodemailer = require("nodemailer");

const sendWelcomeEmail = async (receiver) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      },
      family: 4,
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOption = {
      from: process.env.EMAIL,
      to: receiver,
      subject: "Welcome Email",
      text: `Welcome to our website, hope you like it ${receiver}`,
    };

    const info = await transporter.sendMail(mailOption);
    console.log("Email Sent:", info.messageId);

    return true;
  } catch (error) {
    console.log("Email Error:", error);
    return false;
  }
};

module.exports = { sendWelcomeEmail };