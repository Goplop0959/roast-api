const compliments = require('./compliments.json');

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  const selected = compliments[Math.floor(Math.random() * compliments.length)];
  res.json(selected);
};
