// scripts/generate-adr-index.js
import fs from 'fs';
import path from 'path';

const ADR_DIR = process.env.ADR_DIR
  ? path.resolve(process.env.ADR_DIR)
  : path.resolve('docs/adr');
const OUTPUT_FILE = path.join(ADR_DIR, 'index.md');

function extractInfo(content) {
  const titleMatch = content.match(/^#\s*(ADR[-\d: ]+.+)$/m);
  const dateMatch = content.match(/^\*\*Date:\*\*\s*(.+)$/m);
  const statusMatch = content.match(/^\*\*Status:\*\*\s*(.+)$/m);
  return {
    title: titleMatch ? titleMatch[1].trim() : 'Untitled',
    date: dateMatch ? dateMatch[1].trim() : '—',
    status: statusMatch ? statusMatch[1].trim() : '—',
  };
}

function generateIndex() {
  if (!fs.existsSync(ADR_DIR)) {
    console.error(`❌ ADR directory not found: ${ADR_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(ADR_DIR)
    .filter((f) => f.endsWith('.md') && f !== 'index.md');

  const entries = files.map((file) => {
    const content = fs.readFileSync(path.join(ADR_DIR, file), 'utf-8');
    const { title, date, status } = extractInfo(content);
    const idMatch = file.match(/^(\d{4})-/);
    const id = idMatch ? idMatch[1] : '—';
    return { id, title, status, date, file };
  });

  entries.sort((a, b) => String(a.id).localeCompare(String(b.id)));

  const lines = [
    '# 🧭 ADR Index',
    '',
    '| ID | Title | Status | Date |',
    '|----|--------|---------|------|',
    ...entries.map(
      (e) =>
        `| [${e.id}](./${e.file}) | ${e.title} | ${e.status} | ${e.date} |`,
    ),
    '',
  ];

  fs.writeFileSync(OUTPUT_FILE, lines.join('\n'));
  console.log(`✅ ADR index generated: ${OUTPUT_FILE}`);
}

generateIndex();
