const fs = require('fs');
const path = require('path');
const dir = process.cwd();
const files = ['index.html','styles.css','i18n.js','script.js','reel.js','essaouira.html','ourika-valley.html','imlil-atlas-mountains.html','setti-fatma-waterfalls.html','agadir-beach.html','casablanca-hassan-ii.html','marrakech-hot-air-balloon.html','merzouga-sahara-3-days.html'];
for (const f of files) {
  if (!fs.existsSync(path.join(dir,f))) { console.log(f + ': MISSING'); continue; }
}
// styles.css brace analysis
let css = fs.readFileSync(path.join(dir,'styles.css'),'utf8');
let depth = 0, line = 1, problems = [];
let stack = [];
const lines = css.split('\n');
for (let i=0;i<lines.length;i++){
  let s = lines[i];
  for (let j=0;j<s.length;j++){
    const c = s[j];
    if (c==='\n') continue;
    if (c==='{'){ depth++; stack.push(line); }
    else if (c==='}'){ depth--; if(stack.length) stack.pop(); }
  }
  if (s.includes('\n')) {}
}
console.log('CSS brace depth at end: ' + depth);
// find selectors with unbalanced: report lines where a rule block seems missing close before next selector
// simpler: check that every selector line (ends with {) has matching } eventually
// Print lines 2150-2320
console.log('--- CSS 2150-2320 ---');
lines.forEach((l,i)=>{ if(i+1>=2150 && i+1<=2320) console.log((i+1)+': '+l); });
// index.html checks
const html = fs.readFileSync(path.join(dir,'index.html'),'utf8');
console.log('index: cards ' + (html.match(/class="card"/g)||[]).length);
const news = ['imlil-atlas-mountains.html','setti-fatma-waterfalls.html','agadir-beach.html','casablanca-hassan-ii.html','marrakech-hot-air-balloon.html','merzouga-sahara-3-days.html'];
for (const n of news) {
  console.log('index: '+n+' links='+ (html.split(n).length-1) + ' footer='+ (html.includes('href="'+n) ) );
}
// i18n / script / reel checks
for (const f of ['i18n.js','script.js','reel.js']){
  const t = fs.readFileSync(path.join(dir,f),'utf8');
  console.log('--- '+f+' ---');
  for (const n of news) console.log(f+': '+n+' count=' + t.split(n).length);
  console.log(f+': "Imlil" count=' + t.split('Imlil').length + ' "Merzouga" count=' + t.split('Merzouga').length + ' "Agadir" count=' + t.split('Agadir').length + ' "Casablanca" count=' + t.split('Casablanca').length + ' "Hot Air" count=' + t.split('Hot Air').length + ' "Setti" count=' + t.split('Setti').length);
}
