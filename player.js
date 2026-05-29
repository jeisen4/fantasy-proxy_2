export default async function handler(req, res) {
  // Allow requests from anywhere (CORS fix)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  try {
    const response = await fetch('https://www.25kfantasy.com/players/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml',
        'Accept-Language': 'en-US,en;q=0.9',
      }
    });

    if (!response.ok) throw new Error(`Site returned ${response.status}`);
    const html = await response.text();

    // Parse the player table rows
    const players = {};
    // Match table rows: grab player name, score, cashes columns
    const rowRegex = /<tr[^>]*>[\s\S]*?<\/tr>/gi;
    const rows = html.match(rowRegex) || [];

    for (const row of rows) {
      // Extract player name from profile link
      const nameMatch = row.match(/player-profile\/([^/]+)\/">([^<]+)<\/a>/);
      if (!nameMatch) continue;
      const slug = nameMatch[1];
      const name = nameMatch[2].trim();

      // Extract td values
      const tds = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
      const vals = tds.map(td => td.replace(/<[^>]+>/g, '').trim());
      // Table columns: Rank, Player, Team, Score, Salary, Cashes, Pts/$
      if (vals.length >= 6) {
        players[slug] = {
          name,
          score: parseFloat(vals[3]) || 0,
          cashes: parseInt(vals[5]) || 0,
        };
      }
    }

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate'); // cache 5 min
    res.status(200).json({ ok: true, players, fetched: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
