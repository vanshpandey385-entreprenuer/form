import { scryptSync, timingSafeEqual } from 'node:crypto';

export default async function login(sql, body, res) {
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '').slice(0, 100);

  const [row] = await sql`select id, answers, password_hash, locked_until > now() as locked
    from registrations where email = ${email} and password_hash is not null
    order by id desc limit 1`;
  if (!row) return res.json({ ok: false });
  if (row.locked) return res.json({ ok: false, wait: true });

  const [salt, saved] = row.password_hash.split(':');
  const correct = timingSafeEqual(scryptSync(password, salt, 64), Buffer.from(saved, 'hex'));

  if (!correct) {
    // Five wrong tries lock the account for 15 minutes.
    await sql`update registrations set
      locked_until = case when fails >= 4 then now() + interval '15 minutes' end,
      fails = case when fails >= 4 then 0 else fails + 1 end
      where id = ${row.id}`;
    return res.json({ ok: false });
  }

  await sql`update registrations set fails = 0, locked_until = null where id = ${row.id}`;
  const { email: _email, consent, action, ...profile } = row.answers;
  res.json({ ok: true, email, profile });
}
