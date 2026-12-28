const fs = require('fs');

const f = 'index.html';
const c = fs.readFileSync(f, 'utf8');

// Find all occurrences of 017460729
let pos = 0;
while (true) {
  pos = c.indexOf('017460729', pos);
  if (pos === -1) break;
  console.log('Found at position ' + pos + ': ...' + c.substring(Math.max(0, pos - 20), pos + 30) + '...');
  pos++;
}