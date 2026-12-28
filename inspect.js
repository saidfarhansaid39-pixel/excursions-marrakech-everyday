const fs = require('fs');
let h = fs.readFileSync('styles.css', 'utf8');
const lines = h.split('\n');
// Show the reel-related CSS
for (let i = 2340; i < 2400; i++) {
  console.log((i+1) + ': ' + lines[i].replace(/\r$/, '').slice(0, 200));
}
