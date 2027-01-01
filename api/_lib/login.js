import { startSession } from './session.js';
import { passwordMatches } from './password.js';

// Adds anything an older database is missing (safe to run again).
let ready = false;
async function ensureSchema(sql) {
  if (ready) return;
  await sql`alter table registrations add column if not exists password_hash text`;
  await sql`alter table registrations add column if not exists fails int not null default 0`;
  await sql`alter table registrations add column if not exists locked_until timestamptz`;
  await sql`create table if not exists sessions (token_hash text primary key, email text not null, expires_at timestamptz not null)`;
  ready = true;
}

// Five wrong tries lock the account for 15 minutes.
async function recordFailure(sql, id) {
  await sql`update registrations set
    locked_until = case when fails >= 4 then now() + interval '15 minutes' end,
    fails = case when fails >= 4 then 0 else fails + 1 end
    where id = ${id}`;
}

export default async function login(sql, body, res) {
  const email = String(body.email || '')
    .trim()
    .toLowerCase();
  const password = String(body.password || '').slice(0, 100);

  await ensureSchema(sql);

  const [account] = await sql`select id, answers, password_hash, locked_until > now() as locked
    from registrations where email = ${email} and password_hash is not null
    order by id desc limit 1`;

  if (!account) return res.json({ ok: false });
  if (account.locked) return res.json({ ok: false, wait: true });

  if (!passwordMatches(password, account.password_hash)) {
    await recordFailure(sql, account.id);
    return res.json({ ok: false });
  }

  await sql`update registrations set fails = 0, locked_until = null where id = ${account.id}`;

  await startSession(sql, res, email);
  const { email: _email, consent, action, ...profile } = account.answers;
  res.json({ ok: true, email, profile });
}
