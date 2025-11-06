import { fileURLToPath } from 'url';
import * as fs from 'fs';
import * as path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

// Ensure popup directory exists
const popupDir = path.join(dist, 'popup');
if (!fs.existsSync(popupDir)) {
  fs.mkdirSync(popupDir, { recursive: true });
}

// Move popup.html to the right place
const srcPopupHtml = path.join(dist, 'src', 'popup', 'popup.html');
const destPopupHtml = path.join(popupDir, 'popup.html');
if (fs.existsSync(srcPopupHtml)) {
  fs.copyFileSync(srcPopupHtml, destPopupHtml);
  console.log('Moved popup.html to', destPopupHtml);
}

// Clean up src directory if it exists
const srcDir = path.join(dist, 'src');
if (fs.existsSync(srcDir)) {
  fs.rmSync(srcDir, { recursive: true, force: true });
  console.log('Cleaned up', srcDir);
}
