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

// Replace Pexels photo ID 38084345 with 35449656 (another verified Ourika Valley photo)
const oldId = '38084345';
const newId = '35449656';

console.log('Replacing Pexels photo ID ' + oldId + ' with ' + newId + ' in all HTML files');

for (const file of htmlFiles) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let count = (content.match(new RegExp(oldId, 'g')) || []).length;
    if (count > 0) {
      content = content.replace(new RegExp(oldId, 'g'), newId);
      fs.writeFileSync(file, content, 'utf8');
      console.log('✓ ' + file + ': updated ' + count + ' occurrence(s)');
    } else {
      console.log('○ ' + file + ': no occurrences found');
    }
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! All Pexels photo IDs updated.');