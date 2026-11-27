// Builds the static mockup pages (HTML) from the page modules in ./pages.
// Usage: node build.js            → writes ./<name>.html for every page
const fs = require('fs');
const path = require('path');

// normalise decimals and give middle dots (·) consistent spacing
const tidy = (s) => s.replace(/(\d*\.\d)00(?=\D)/g, '$1').replace(/ · /g, '<i class="d">·</i>');

const dir = path.join(__dirname, 'pages');
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js') && !f.startsWith('_')).sort()) {
  const html = require(path.join(dir, f));
  const out = path.join(__dirname, f.replace(/\.js$/, '.html'));
  fs.writeFileSync(out, tidy(html));
  console.log('built', path.basename(out));
}
