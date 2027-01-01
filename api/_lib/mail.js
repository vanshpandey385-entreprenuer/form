import nodemailer from 'nodemailer';

export async function sendConfirmation(email, token) {
  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  });
  const link = `${process.env.SITE_URL}/api/verify?token=${token}`;

  await transport.sendMail({
    from: `FORM <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Confirm your FORM registration',
    text: `Open this link to confirm:\n${link}\n\nNot you? Ignore this email.`,
  });
}
