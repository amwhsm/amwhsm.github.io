// Hexo posts -> Typecho import XML (WordPress MPT format)
import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { marked } from 'marked';

const postsDir = 'source/_posts';
const posts = readdirSync(postsDir).filter(f => f.endsWith('.md')).sort();

// simple front matter parse (YAML subset used by Hexo posts)
function parseFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  const fm = m[1];
  const data = {};
  let currentList = null;
  for (const rawLine of fm.split(/\r?\n/)) {
    const listKey = rawLine.match(/^(\w+):\s*$/);
    const kv = rawLine.match(/^(\w+):\s*(.*)$/);
    const item = rawLine.match(/^\s+-\s+(.*)$/);
    if (item) {
      if (currentList) data[currentList].push(item[1].replace(/^["']|["']$/g, ''));
      continue;
    }
    if (listKey) { currentList = listKey[1]; data[currentList] = []; continue; }
    if (kv) {
      currentList = null;
      let v = kv[2].trim().replace(/^["']|["']$/g, '');
      data[kv[1]] = v;
    }
  }
  return { data, body: m[2] };
}

const toXml = s => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

function isoDate(d) {
  // normalize to ISO with +08:00 offset (site timezone)
  const raw = String(d || '2026-12-11T08:00:00');
  const parsed = new Date(raw.replace(' ', 'T'));
  if (isNaN(parsed)) return '2026-12-11T08:00:00+08:00';
  return parsed.toISOString().replace(/Z$/, '+00:00');
}

let tagId = 1, catId = 1;
let postXml = '';

for (const file of posts) {
  const { data, body } = parseFrontMatter(readFileSync(join(postsDir, file), 'utf8'));
  const slug = file.replace(/\.md$/, '');
  const html = marked.parse(body);
  const date = isoDate(data.date);
  const cats = Array.isArray(data.categories) ? data.categories : (data.categories ? [data.categories] : []);
  const tags = Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : []);

  let catsXml = '';
  for (const c of cats) {
    catsXml += `<category domain="category" object_id="${catId}"><category_nicename>${toXml(c)}</category_nicename><category_taxonomy>category</category_taxonomy></category>`;
    catId++;
  }
  let tagsXml = '';
  for (const t of tags) {
    tagsXml += `<category domain="post_tag" object_id="${tagId}"><category_nicename>${toXml(t)}</category_nicename><category_taxonomy>post_tag</category_taxonomy></category>`;
    tagId++;
  }

  postXml += `
    <wp:post>
      <wp:post_id>0</wp:post_id>
      <wp:post_date>${date}</wp:post_date>
      <wp:post_date_gmt>${date}</wp:post_date_gmt>
      <wp:post_modified>${date}</wp:post_modified>
      <wp:post_status>publish</wp:post_status>
      <wp:post_parent>0</wp:post_parent>
      <wp:menu_order>0</wp:menu_order>
      <wp:post_type>post</wp:post_type>
      <wp:post_ping_url></wp:post_ping_url>
      <wp:post_name>${toXml(slug)}</wp:post_name>
      <wp:post_excerpt></wp:post_excerpt>
      <wp:post_content><![CDATA[${html}]]></wp:post_content>
      <wp:comment_status>open</wp:comment_status>
      <wp:ping_status>open</wp:ping_status>
      <wp:post_password></wp:post_password>
      <wp:is_sticky>0</wp:is_sticky>
      ${catsXml}${tagsXml}
    </wp:post>`;

  console.log(`- ${slug}: "${data.title}" (${cats.join(',') || '无分类'}, tags: ${tags.join(',') || '无'})`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:wp="http://wordpress.org/export/1.2">
  <channel>
    <title>amwhsm.github.io</title>
    <link>https://amwhsm.github.io</link>
    <description>Hexo blog export for Typecho import</description>
    ${postXml}
  </channel>
</rss>`;

writeFileSync('/workspace/typecho-import.xml', xml, 'utf8');
console.log(`\nOK -> /workspace/typecho-import.xml (${(xml.length / 1024).toFixed(1)} KB, ${posts.length} posts)`);
