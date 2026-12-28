const fs = require('fs');

const htmlFiles = [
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

const targetNumber = '0617460729';

console.log('Updating WhatsApp links to ' + targetNumber);

for (const file of htmlFiles) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let count = (content.match(new RegExp(targetNumber.replace(/\./g, '\\.'), 'g')) || []).length;
    if (count > 0) {
      content = content.replace(new RegExp(targetNumber, 'g'), targetNumber);
      fs.writeFileSync(file, content, 'utf8');
      console.log('✓ ' + file + ': updated ' + count + ' link(s)');
    } else {
      console.log('○ ' + file + ': no matches for ' + targetNumber);
    }
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! All WhatsApp links updated to ' + targetNumber);