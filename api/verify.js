import { database } from './_lib/database.js';
import { hashPassword } from './_lib/password.js';

function page(res, status, body) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.status(status)
    .send(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
<title>FORM</title>
<body style="font-family:sans-serif;background:#0d0e0c;color:#f2f3ec;max-width:340px;margin:60px auto;padding:0 20px">
<h1>FORM</h1>${body}</body>`);
}

export default async function handler(req, res) {
  const data = req.method === 'POST' ? req.body : req.query;
  const token = String(data.token || '');
  if (!/^[0-9a-f-]{36}$/.test(token)) return page(res, 400, '<p>Invalid link.</p>');

  const sql = database();
  const [row] = await sql`select id, password_hash from registrations
    where token = ${token} and created_at > now() - interval '24 hours'`;
  if (!row)
    return page(res, 400, '<p>This link is invalid or has expired. Please register again.</p>');
  if (row.password_hash)
    return page(
      res,
      200,
      '<p>Your password is already set. <a style="color:#d4ff3f" href="/login">Log in</a></p>',
    );

  const form = `<p>Your registration is confirmed. Create a password (at least 8 characters).</p>
<form method="post" action="/api/verify">
<input type="hidden" name="token" value="${token}">
<input type="password" name="password" minlength="8" maxlength="100" required autocomplete="new-password" placeholder="New password" style="width:100%;padding:12px;box-sizing:border-box">
<button style="width:100%;margin-top:12px;padding:12px;background:#d4ff3f;border:0;font-weight:700">Create password</button>
</form>`;

  if (req.method !== 'POST') {
    await sql`update registrations set verified = true where id = ${row.id}`;
    return page(res, 200, form);
  }

  const password = String(req.body.password || '');
  if (password.length < 8 || password.length > 100) return page(res, 400, form);

  const hash = hashPassword(password);
  await sql`delete from sessions where email = (select email from registrations where id = ${row.id})`;
  await sql`update registrations set password_hash = null
    where id <> ${row.id} and email = (select email from registrations where id = ${row.id})`;
  await sql`update registrations set password_hash = ${hash}, verified = true
    where id = ${row.id} and password_hash is null`;

  page(res, 200, '<p>Password created. <a style="color:#d4ff3f" href="/login">Log in now</a></p>');
}
