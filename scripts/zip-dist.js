const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const out = path.join(root, `charmera-weekly-pic-${Date.now()}.zip`);

if (!fs.existsSync(dist)) {
  console.error('dist/ not found, skipping zip');
  process.exit(0);
}

const output = fs.createWriteStream(out);
const archive = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => {
  console.log(`Created ${out} (${archive.pointer()} total bytes)`);
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);
archive.directory(dist, false);
archive.finalize();
