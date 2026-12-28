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

// 1. Update topbar href in index.html (old number 017460729 in wa.me link)
console.log('Updating topbar href in index.html...');
let content = fs.readFileSync('index.html', 'utf8');
content = content.replace('https://wa.me/017460729', 'https://wa.me/2120617460729');
fs.writeFileSync('index.html', content, 'utf8');
console.log('✓ index.html topbar updated');

// 2. Update WhatsApp strong text in all detail pages
console.log('Updating WhatsApp text in detail pages...');
for (const file of htmlFiles) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    // Replace the strong text 017460729 with 2120617460729
    content = content.replace('017460729', '2120617460729');
    // Also update the wa.me href if present
    content = content.replace('https://wa.me/017460729', 'https://wa.me/2120617460729');
    fs.writeFileSync(file, content, 'utf8');
    console.log('✓ ' + file + ': updated');
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! Old number replaced with new number.');