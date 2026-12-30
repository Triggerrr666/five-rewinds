const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const fontDir = path.join(root, 'docs', 'fonts');
fs.mkdirSync(fontDir, { recursive: true });
for (const [name, scope, family, weight] of [
  ['display', '@fontsource-variable', 'bricolage-grotesque', 'standard'],
  ['sans', '@fontsource-variable', 'dm-sans', 'wght'],
  ['mono', '@fontsource', 'ibm-plex-mono', '600'],
]) {
  const src = path.join(root, 'node_modules', scope, family);
  fs.copyFileSync(
    path.join(src, 'files', family + '-latin-' + weight + '-normal.woff2'),
    path.join(fontDir, name + '.woff2'),
  );
  fs.copyFileSync(path.join(src, 'LICENSE'), path.join(fontDir, name + '-OFL.txt'));
}
