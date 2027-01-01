import { database } from './_lib/database.js';
import { sendConfirmation } from './_lib/mail.js';
import login from './_lib/login.js';

const EMAIL_PATTERN = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  if (req.body.action === 'login') return login(database(), req.body, res);

  const answers = { ...req.body };
  const email = String(answers.email || '')
    .trim()
    .toLowerCase();

  if (!EMAIL_PATTERN.test(email) || JSON.stringify(answers).length > 2000) {
    return res.status(400).json({ ok: false });
  }

  const sql = database();

  // Stop the same address being emailed again and again.
  const recent = await sql`select 1 from registrations
    where email = ${email} and created_at > now() - interval '10 minutes'`;
  if (recent.length) return res.status(429).json({ ok: false });

  const [row] = await sql`insert into registrations (email, answers)
    values (${email}, ${JSON.stringify(answers)}) returning id, token`;

  try {
    await sendConfirmation(email, row.token);
  } catch (error) {
    await sql`delete from registrations where id = ${row.id}`;
    return res.status(502).json({ ok: false });
  }

  res.json({ ok: true });
}
