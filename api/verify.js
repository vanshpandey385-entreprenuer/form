import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  const token = String(req.query.token || '');
  if (!/^[0-9a-f-]{36}$/.test(token)) return res.status(400).send('Invalid link.');

  const sql = neon(process.env.DATABASE_URL);
  const rows = await sql`update registrations set verified = true where token = ${token} returning id`;

  res.send(rows.length ? 'Your registration is confirmed.' : 'Invalid link.');
}
