const fs = require('fs');

const directory = '.';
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

const oldNumber = '2120617460729';  // current (changed)
const newNumber = '21217460729';    // original

console.log('Reverting WhatsApp links from ' + oldNumber + ' back to ' + newNumber);

for (const file of htmlFiles) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let count = (content.match(new RegExp(oldNumber.replace(/\./g, '\\.'), 'g')) || []).length;
    if (count > 0) {
      content = content.replace(new RegExp(oldNumber, 'g'), newNumber);
      fs.writeFileSync(file, content, 'utf8');
      console.log('✓ ' + file + ': reverted ' + count + ' link(s)');
    } else {
      console.log('○ ' + file + ': no links found with old number');
    }
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! Phone number reverted to original.');