import nodemailer from "nodemailer";

const emailUser = process.env.EMAIL_USER?.trim();
const emailAppPassword = process.env.EMAIL_APP_PASSWORD?.replace(/\s/g, "");

if (!emailUser || !emailAppPassword) {
  console.warn(
    "SMTP no configurado: define EMAIL_USER y EMAIL_APP_PASSWORD en backend/.env"
  );
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: emailUser,
    pass: emailAppPassword
  }
});

export default transporter;
