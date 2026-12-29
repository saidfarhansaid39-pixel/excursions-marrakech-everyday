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

let allGood = true;
for (const f of files) {
  const c = fs.readFileSync(f, 'utf8');
  if (!c.includes('0617460729')) {
    console.log(f + ' MISSING 0617460729');
    allGood = false;
  }
  if (c.includes('017460729')) {
    console.log(f + ' STILL HAS 017460729');
    allGood = false;
  }
}
console.log('All ' + files.length + ' files: ' + (allGood ? 'OK' : 'ISSUES'));