const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const targets = [path.join(root, 'icons'), path.join(root, 'public', 'icons')];

for (const dir of targets) {
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    if (file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg')) {
      const fp = path.join(dir, file);
      try {
        fs.unlinkSync(fp);
        console.log('Deleted', fp);
      } catch (err) {
        console.error('Failed to delete', fp, err.message);
      }
    }
  }
}

console.log('Cleanup complete');
