import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const nextDir = path.join(root, process.env.NEXT_DIST_DIR || '.next');

if (!fs.existsSync(nextDir)) {
  console.error('.next directory not found. Run next build first.');
  process.exit(1);
}

if (process.env.NEXT_PUBLIC_ALLOW_PLACEHOLDERS === '1') {
  console.log('Skipping placeholder scan (NEXT_PUBLIC_ALLOW_PLACEHOLDERS=1).');
  process.exit(0);
}

const scanTargets = [
  { dir: path.join(nextDir, 'server', 'app'), ext: /\.(html|rsc)$/ },
  { dir: path.join(nextDir, 'static', 'chunks'), ext: /\.js$/ },
];

const patterns = [
  { label: '[TODO', regex: /\[TODO/i },
  { label: '.example', regex: /\.example\b/i },
  { label: 'lorem', regex: /\blorem\b/i },
];

function walk(dir, extRegex) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full, extRegex));
    } else if (extRegex.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const hits = [];
for (const target of scanTargets) {
  for (const file of walk(target.dir, target.ext)) {
    const rel = path.relative(root, file);
    const content = fs.readFileSync(file, 'utf8');
    for (const p of patterns) {
      if (p.regex.test(content)) {
        hits.push(`${rel} matched "${p.label}"`);
      }
    }
  }
}

if (hits.length > 0) {
  console.error('Placeholder scan failed! Found forbidden strings in production output:');
  for (const h of hits) console.error(' - ' + h);
  process.exit(1);
}

console.log('Placeholder scan passed: 0 [TODO, .example, or lorem leaks in production output.');
