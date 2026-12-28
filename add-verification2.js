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

const verificationCode = 't9qrCdjbE5cRDEMAQ1LwIfzJIdov_DTDfaGH-WaPsTc';
const metaTag = '<meta name="google-site-verification" content="' + verificationCode + '">';

console.log('Adding Google Site Verification meta tag to ' + htmlFiles.length + ' HTML files');

for (const file of htmlFiles) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    
    // Check if meta tag already exists with this code
    if (content.includes(verificationCode)) {
      console.log('○ ' + file + ': already has this verification tag');
      continue;
    }
    
    // Also remove any previous Google verification tag if present
    content = content.replace(/<meta name="google-site-verification"[^>]*>/g, '');
    
    // Insert meta tag before the closing </head> tag
    content = content.replace('</head>', metaTag + '\n</head>');
    
    fs.writeFileSync(file, content, 'utf8');
    console.log('✓ ' + file + ': added verification tag');
  } catch (e) {
    console.log('✗ ' + file + ': error - ' + e.message);
  }
}

console.log('\nDone! Google Site Verification tag added to all HTML files.');