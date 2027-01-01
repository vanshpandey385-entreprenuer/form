import { database } from './_lib/database.js';
import { guard } from './_lib/guard.js';
import { sessionEmail, endSession } from './_lib/session.js';
// GET: who is logged in. DELETE: log out. DELETE ?account=1: erase the account.
export default async function handler(req, res) {
  if (!guard(req, res, { methods: ['GET', 'DELETE'], limit: 60 })) return;
  try {
    const sql = database();
    const email = await sessionEmail(sql, req);
    if (req.method === 'DELETE') {
      if (req.query.account && email) {
        await sql`delete from registrations where email = ${email}`;
        await sql`delete from sessions where email = ${email}`;
      }
      await endSession(sql, req, res);
      return res.json({ ok: true });
    }
    res.status(email ? 200 : 401).json({ ok: Boolean(email), email });
  } catch (e) {
    console.error('session failed', e.code || e.name);
    res.status(500).json({ ok: false });
  }
}
