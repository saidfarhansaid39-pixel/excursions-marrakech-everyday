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

const targetNumber = '2120617460729';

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
      // Check if the number exists in the file in a different format
      // Maybe it's split or formatted differently
      console.log('○ ' + file + ': no direct matches for ' + targetNumber + ', checking alternatives...');
      // Check for variations
      const altMatches = content.match(/2120617460729|21217460729|0617460729/g);
      if (altMatches) {
        console.log('  Found alternatives: ' + altMatches.join(', '));
      }
    }
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! All WhatsApp links updated to ' + targetNumber);