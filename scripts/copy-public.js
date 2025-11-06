const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const iconsSrc = path.join(root, 'icons');
const publicIcons = path.join(root, 'public', 'icons');

if (!fs.existsSync(iconsSrc)) {
  console.error('No icons/ directory found at', iconsSrc);
  process.exit(1);
}

fs.mkdirSync(publicIcons, { recursive: true });

for (const file of fs.readdirSync(iconsSrc)) {
  const src = path.join(iconsSrc, file);
  const dest = path.join(publicIcons, file);
  fs.copyFileSync(src, dest);
  console.log('Copied', file);
}

console.log('Icons copied to public/icons');
