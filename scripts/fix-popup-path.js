const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const srcPopup = path.join(dist, 'src', 'popup', 'popup.html');
const targetDir = path.join(dist, 'popup');
const targetPopup = path.join(targetDir, 'popup.html');

if (fs.existsSync(srcPopup)) {
  fs.mkdirSync(targetDir, { recursive: true });
  fs.copyFileSync(srcPopup, targetPopup);
  console.log('Copied popup to', targetPopup);
} else {
  console.warn('Source popup not found at', srcPopup);
}
