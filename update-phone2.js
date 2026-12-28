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

const fromNumber = '21217460729';
const toNumber = '2120617460729';

console.log('Updating WhatsApp links from ' + fromNumber + ' to ' + toNumber);

for (const file of htmlFiles) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let count = (content.match(new RegExp(fromNumber.replace(/\./g, '\\.'), 'g')) || []).length;
    if (count > 0) {
      content = content.replace(new RegExp(fromNumber, 'g'), toNumber);
      fs.writeFileSync(file, content, 'utf8');
      console.log('✓ ' + file + ': updated ' + count + ' link(s)');
    } else {
      console.log('○ ' + file + ': no matches for ' + fromNumber + ', checking...');
      // Check what number exists
      const existing = content.match(/212\d{9}/g);
      if (existing) {
        console.log('  Current number in file: ' + existing[0]);
      }
    }
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! All WhatsApp links should now be ' + toNumber);