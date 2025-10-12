import nodemailer from "nodemailer";

export const mailer = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.USER_EMAIL,
    pass: process.env.USER_PASSWORD
  }
});

export const sendMail = async ({ to, subject, html }) => {
  return mailer.sendMail({
    from: process.env.USER_EMAIL,
    to,
    subject,
    html
  });
};
