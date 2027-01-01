import { createHash, randomBytes } from 'node:crypto';
const DAYS = 14;
const digest = (t) => createHash('sha256').update(t).digest('hex');
const cookie = (value, age) => `form_sid=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
export const tokenFrom = (req) => /(?:^|; )form_sid=([0-9a-f]{64})/.exec(req.headers.cookie || '')?.[1];
export async function startSession(sql, res, email) {
  const token = randomBytes(32).toString('hex');
  await sql`delete from sessions where expires_at < now()`;
  await sql`insert into sessions (token_hash, email, expires_at)
    values (${digest(token)}, ${email}, now() + interval '14 days')`;
  res.setHeader('Set-Cookie', cookie(token, DAYS * 86400));
}
export async function sessionEmail(sql, req) {
  const token = tokenFrom(req);
  if (!token) return null;
  const [row] = await sql`select email from sessions where token_hash = ${digest(token)} and expires_at > now()`;
  return row?.email || null;
}
export async function endSession(sql, req, res) {
  const token = tokenFrom(req);
  if (token) await sql`delete from sessions where token_hash = ${digest(token)}`;
  res.setHeader('Set-Cookie', cookie('', 0));
}
