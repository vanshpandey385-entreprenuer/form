// Live shop prices through Google Shopping (SerpApi). Needs SERPAPI_KEY.
import { guard } from './_lib/guard.js';

export default async function handler(req, res) {
  if (!guard(req, res, { methods: ['GET'], limit: 10 })) return;
  const q = String(req.query.q || '').trim().slice(0, 80);
  if (!q || !process.env.SERPAPI_KEY) return res.status(q ? 503 : 400).json({ items: [] });
  try {
    const url = new URL('https://serpapi.com/search.json');
    url.search = new URLSearchParams({ engine: 'google_shopping', q, gl: 'in', hl: 'en', api_key: process.env.SERPAPI_KEY });
    const data = await (await fetch(url)).json();
    const items = (data.shopping_results || []).filter((x) => x.price)
      .sort((a, b) => a.extracted_price - b.extracted_price).slice(0, 20)
      .map((x) => ({ title: x.title, price: x.price, store: x.source, link: x.product_link || x.link }));
    res.setHeader('Cache-Control', 's-maxage=3600');
    res.json({ items });
  } catch (e) {
    res.status(502).json({ items: [] });
  }
}
