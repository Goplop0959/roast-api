const roasts = require('./roasts.json');
const EXTERNAL = [
  'https://evilinsult.com/generate_insult.php?lang=en&type=json',
  'https://insult.mattbas.org/api/insult.json'
];

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  const useExternal = req.query.external === 'true';

  if (useExternal) {
    const url = EXTERNAL[Math.floor(Math.random() * EXTERNAL.length)];
    try {
      const resp = await fetch(url);
      const data = await resp.json();
      return res.json({ id: null, roast: data.insult || data.message || 'Could not fetch', type: 'External', source: 'external' });
    } catch {
      const fallback = roasts[Math.floor(Math.random() * roasts.length)];
      return res.json(fallback);
    }
  }

  const selected = roasts[Math.floor(Math.random() * roasts.length)];
  res.json(selected);
};
