// Same-origin check, size limit and a best-effort per-instance rate limit.
const hits = new Map();
export function guard(req, res, { methods, limit = 20 }) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = (code) => (res.status(code).json({ ok: false }), false);
  if (!methods.includes(req.method)) return fail(405);
  const origin = req.headers.origin;
  if (origin && new URL(origin).host !== req.headers.host) return fail(403);
  if (Number(req.headers['content-length'] || 0) > 4096) return fail(413);
  const key = (req.headers['x-real-ip'] || '') + req.url.split('?')[0];
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < 60000);
  if (list.push(now) > limit) return fail(429);
  if (hits.size > 5000) hits.clear();
  hits.set(key, list);
  return true;
}
