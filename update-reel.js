const fs = require('fs');

const file = 'reel.js';
let content = fs.readFileSync(file, 'utf8');

const oldId = '38084345';
const newId = '35449656';

let count = (content.match(new RegExp(oldId, 'g')) || []).length;
if (count > 0) {
  content = content.replace(new RegExp(oldId, 'g'), newId);
  fs.writeFileSync(file, content, 'utf8');
  console.log('✓ reel.js: updated ' + count + ' occurrence(s)');
} else {
  console.log('○ reel.js: no occurrences of ' + oldId + ' found');
  // Check what IDs are in the file
  const ids = content.match(/\d{8}/g);
  if (ids) {
    console.log('IDs found in reel.js: ' + ids.filter(id => id === oldId || id === newId).join(', '));
  }
}

console.log('Done with reel.js');