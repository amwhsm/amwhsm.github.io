// Export Hexo posts to JSON for Typecho XML-RPC import
import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { marked } from 'marked';

const postsDir = 'source/_posts';
const files = readdirSync(postsDir).filter(f => f.endsWith('.md')).sort();

function parseFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  const fm = m[1];
  const data = {};
  let list = null;
  for (const line of fm.split(/\r?\n/)) {
    const ik = line.match(/^(\w+):\s*$/);
    const kv = line.match(/^(\w+):\s*(.*)$/);
    const it = line.match(/^\s+-\s+(.*)$/);
    if (it) { if (list) data[list].push(it[1].replace(/^["']|["']$/g, '')); continue; }
    if (ik) { list = ik[1]; data[list] = []; continue; }
    if (kv) { list = null; data[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, ''); }
  }
  return { data, body: m[2] };
}

const out = files.map(file => {
  const { data, body } = parseFrontMatter(readFileSync(join(postsDir, file), 'utf8'));
  const slug = file.replace(/\.md$/, '');
  return {
    title: data.title || slug,
    slug,
    date: data.date || '',
    categories: Array.isArray(data.categories) ? data.categories : (data.categories ? [data.categories] : []),
    tags: Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : []),
    html: marked.parse(body),
  };
});

writeFileSync('/workspace/typecho-posts.json', JSON.stringify(out, null, 2), 'utf8');
console.log(`Wrote ${out.length} posts -> /workspace/typecho-posts.json`);
for (const p of out) console.log(`  - ${p.title} [${p.categories.join(',')||'-'}] tags:${p.tags.join(',')||'-'}`);
