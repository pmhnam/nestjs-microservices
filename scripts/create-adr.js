// scripts/adr-new.js
import fs from 'fs';
import path from 'path';

const ADR_DIR = path.resolve('docs/adr');
const TEMPLATE_FILE = path.join(ADR_DIR, 'architecture-decision-record.md');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function pad4(n) {
  return String(n).padStart(4, '0');
}

function slugify(s) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function nextId(dir) {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  const ids = files
    .map((f) => (f.match(/^(\d{4})-/) ? Number(RegExp.$1) : null))
    .filter((n) => Number.isFinite(n));
  return ids.length ? Math.max(...ids) + 1 : 1;
}

function parseArgs() {
  const [, , ...args] = process.argv;
  const title = args.find((a) => !a.startsWith('--')) || '';
  const opts = {};
  for (const a of args.filter((a) => a.startsWith('--'))) {
    const [k, v = ''] = a.replace(/^--/, '').split('=');
    opts[k] = v;
  }
  return {
    title,
    status: opts.status || 'Proposed',
    author: opts.author || '',
    date: opts.date || new Date().toISOString().slice(0, 10),
  };
}

function loadTemplate() {
  if (!fs.existsSync(TEMPLATE_FILE)) {
    console.error(`❌ Template not found: ${TEMPLATE_FILE}`);
    process.exit(1);
  }
  return fs.readFileSync(TEMPLATE_FILE, 'utf-8');
}

function main() {
  const { title, status, author, date } = parseArgs();
  if (!title) {
    console.error(
      '❌ Usage: npm run adr:new -- "Decision Title" --status=Proposed --author="Your Name"',
    );
    process.exit(1);
  }

  ensureDir(ADR_DIR);

  const id = nextId(ADR_DIR);
  const idStr = pad4(id);
  const fileName = `${idStr}-${slugify(title)}.md`;
  const filePath = path.join(ADR_DIR, fileName);

  const template = loadTemplate()
    .replace('[ID]', idStr)
    .replace('[TITLE]', title)
    .replace('[DATE]', date)
    .replace('[STATUS]', status)
    .replace('[AUTHOR]', author);

  fs.writeFileSync(filePath, template, 'utf-8');
  console.log(`✅ Created: ${filePath}`);
}

main();
