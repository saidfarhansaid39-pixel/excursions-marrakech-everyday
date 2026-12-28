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

let found = 0;
for (const f of files) {
  try {
    const c = fs.readFileSync(f, 'utf8');
    if (c.includes('017460729')) {
      found++;
      console.log(f + ' has 017460729');
    }
  } catch (e) {
    console.log(f + ' error: ' + e.message);
  }
}

console.log('Total files with old number: ' + found);