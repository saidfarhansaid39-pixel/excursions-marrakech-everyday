const fs = require('fs');

const files = [
  'index.html',
  'imlil-atlas-mountains.html',
  'setti-fatma-waterfalls.html',
  'agadir-beach.html',
  'casablanca-hassan-ii.html',
  'marrakech-hot-air-balloon.html',
  'merzouga-sahara-3-days.html',
  'ourika-valley.html',
  'ouzoud-waterfalls.html',
  'agafay-desert.html',
  'essaouira.html',
  'ait-ben-haddou.html',
  'palmeraie-quad.html'
];

for (const f of files) {
  try {
    const c = fs.readFileSync(f, 'utf8');
    const matches = c.match(/017460729/g);
    if (matches) {
      console.log(f + ': ' + matches.length + ' occurrence(s)');
      // Show context around first match
      const idx = c.indexOf('017460729');
      if (idx !== -1) {
        console.log('  Context: ...' + c.substring(Math.max(0, idx - 30), idx + 40) + '...');
      }
    }
  } catch (e) {
    console.log(f + ' error: ' + e.message);
  }
}