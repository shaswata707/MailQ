import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_SENDER,
    pass: process.env.APP_PASSWORD,
  },
});

export const sendEmail = async (email, payload) => {
  try {
    await transporter.sendMail({
      from: process.env.MAIL_SENDER,
      to: email,
      text: payload.text,
      subject: payload.subject,
    });
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};
