import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'src');

const forbiddenInSrc = [
  { name: '.example domain', regex: /\.example\b/i },
  { name: 'lorem ipsum', regex: /\blorem\b/i },
];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(ts|tsx|css|mdx?)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const errors = [];
for (const file of walk(srcDir)) {
  const content = fs.readFileSync(file, 'utf8');
  for (const rule of forbiddenInSrc) {
    if (rule.regex.test(content)) {
      errors.push(`${path.relative(root, file)} contains forbidden ${rule.name}`);
    }
  }
}

// Verify feature flags vs supporting content
const siteTs = fs.readFileSync(path.join(srcDir, 'content', 'site.ts'), 'utf8');
const packagesTs = fs.readFileSync(path.join(srcDir, 'content', 'packages.ts'), 'utf8');

if (/prices:\s*true\b/.test(siteTs) && /price:\s*null\b/.test(packagesTs)) {
  errors.push('features.prices is true but packages.ts still has price: null');
}

if (
  /socials:\s*true\b/.test(siteTs) &&
  /linkedin:\s*null\b/.test(siteTs) &&
  /instagram:\s*null\b/.test(siteTs)
) {
  errors.push('features.socials is true but linkedin and instagram are both null');
}

if (errors.length > 0) {
  console.error('Prebuild check failed:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log('Prebuild check passed.');
