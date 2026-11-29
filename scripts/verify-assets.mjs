import fs from 'fs';
import path from 'path';

function findFiles(dir, exts) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      if (!fullPath.includes('node_modules') && !fullPath.includes('.next')) {
        results = results.concat(findFiles(fullPath, exts));
      }
    } else {
      if (exts.some(ext => file.endsWith(ext))) {
        results.push(fullPath);
      }
    }
  });
  return results;
}

const sourceFiles = [
  ...findFiles('app', ['.ts', '.tsx']),
  ...findFiles('components', ['.ts', '.tsx']),
  ...findFiles('data', ['.ts', '.tsx']),
  ...findFiles('lib', ['.ts', '.tsx'])
];

const missing = [];
const checked = new Set();

sourceFiles.forEach(sf => {
  const content = fs.readFileSync(sf, 'utf8');
  const matches = content.match(/["']\/images\/[^"']+["']/g);
  if (matches) {
    matches.forEach(m => {
      const relPath = m.slice(1, -1);
      if (!checked.has(relPath)) {
        checked.add(relPath);
        const diskPath = path.join('public', relPath);
        if (!fs.existsSync(diskPath)) {
          missing.push({ sourceFile: sf, referencedPath: relPath });
        }
      }
    });
  }
});

console.log('Total checked /images/ paths:', checked.size);
console.log('Missing paths count:', missing.length);
if (missing.length > 0) {
  console.log('Missing paths details:', missing);
} else {
  console.log('PERFECT: Every single /images/ path exists on disk!');
}
