import login from './_login.js';
import { neon } from '@neondatabase/serverless';
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  if (req.body.action === 'login') return login(neon(process.env.DATABASE_URL), req.body, res);

  const answers = { ...req.body };
  const email = String(answers.email || '').trim().toLowerCase();
  if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email) || JSON.stringify(answers).length > 2000) {
    return res.status(400).json({ ok: false });
  }

  const sql = neon(process.env.DATABASE_URL);

  // Stop the same address being emailed again and again.
  const recent = await sql`select 1 from registrations
    where email = ${email} and created_at > now() - interval '10 minutes'`;
  if (recent.length) return res.status(429).json({ ok: false });

  const [row] = await sql`insert into registrations (email, answers)
    values (${email}, ${JSON.stringify(answers)}) returning id, token`;

  const mail = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  });

  try {
    await mail.sendMail({
      from: `FORM <${process.env.GMAIL_USER}>`,
      to: email,
      subject: 'Confirm your FORM registration',
      text: `Open this link to confirm:\n${process.env.SITE_URL}/api/verify?token=${row.token}\n\nNot you? Ignore this email.`,
    });
  } catch (error) {
    await sql`delete from registrations where id = ${row.id}`;
    return res.status(502).json({ ok: false });
  }

  res.json({ ok: true });
}
