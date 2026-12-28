const fs = require('fs');

const file = 'index.html';
let content = fs.readFileSync(file, 'utf8');

// Replace all formats of the old number
content = content.replace(/017460729/g, '2120617460729');
content = content.replace(/href="tel:017460729"/g, 'href="tel:2120617460729"');
content = content.replace(/data-wa-display>017460729/g, 'data-wa-display>2120617460729');
content = content.replace(/contactPhoneLink">017460729<\/a>/g, 'contactPhoneLink">2120617460729</a>');

fs.writeFileSync(file, content, 'utf8');
console.log('index.html updated');

// Now do the same for all detail pages
const detailFiles = [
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

for (const file of detailFiles) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/017460729/g, '2120617460729');
    content = content.replace(/href="tel:017460729"/g, 'href="tel:2120617460729"');
    content = content.replace(/data-wa-display>017460729/g, 'data-wa-display>2120617460729');
    content = content.replace(/contactPhoneLink">017460729<\/a>/g, 'contactPhoneLink">2120617460729</a>');
    fs.writeFileSync(file, content, 'utf8');
    console.log('✓ ' + file + ': updated');
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! All old number formats replaced.');