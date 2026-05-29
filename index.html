export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const { slug } = req.query;
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    res.status(400).json({ ok: false, error: 'Invalid slug' }); return;
  }

  try {
    const response = await fetch(`https://www.25kfantasy.com/players/player-profile/${slug}/`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml',
      }
    });

    if (!response.ok) throw new Error(`Site returned ${response.status}`);
    const html = await response.text();

    // Find 2026 EVENT RESULTS section and parse its table
    const events = [];
    const section = html.match(/2026 EVENT RESULTS[\s\S]*?(<table[\s\S]*?<\/table>)/i);
    if (section) {
      const rowRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
      let match;
      let first = true;
      while ((match = rowRegex.exec(section[1])) !== null) {
        if (first) { first = false; continue; } // skip header row
        const tds = match[1].match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
        const vals = tds.map(td => td.replace(/<[^>]+>/g, '').trim());
        if (vals.length >= 3 && vals[0]) {
          events.push({
            event: vals[0],
            place: vals[1],
            score: parseFloat(vals[2]) || 0,
          });
        }
      }
    }

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    res.status(200).json({ ok: true, slug, events, fetched: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
