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

const oldNumber = '017460729';
const newNumber = '0617460729';

console.log('Updating WhatsApp links from ' + oldNumber + ' to ' + newNumber);

for (const file of htmlFiles) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let count = (content.match(new RegExp(oldNumber.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    if (count > 0) {
      content = content.replace(new RegExp(oldNumber, 'g'), newNumber);
      fs.writeFileSync(file, content, 'utf8');
      console.log('✓ ' + file + ': updated ' + count + ' link(s)');
    } else {
      console.log('○ ' + file + ': no matches for ' + oldNumber);
    }
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! All WhatsApp links updated to ' + newNumber);