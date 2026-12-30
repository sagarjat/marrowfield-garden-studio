// Builds the site: src/ + site.config.json -> site/
// Usage: node build.js   (no packages needed)
const fs = require('fs');
const path = require('path');
const basePath = require('./base-path');

const root = __dirname;
const src = path.join(root, 'src');
const out = path.join(root, 'site');

const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const layout = fs.readFileSync(path.join(src, 'layout.html'), 'utf8');

// Navigation order. To add a page: create src/pages/<name>.html and list it here.
const nav = [
  ['index.html', 'Home'],
  ['about.html', 'About'],
  ['services.html', 'Services'],
  ['projects.html', 'Projects'],
  ['faq.html', 'FAQ'],
  ['contact.html', 'Contact'],
];

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function fill(template, values, file) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`Unknown placeholder {{${key}}} in ${file}`);
    return values[key];
  });
}

const safeConfig = Object.fromEntries(Object.entries(config).map(([k, v]) => [k, escapeHtml(v)]));

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(src, 'assets'), path.join(out, 'assets'), { recursive: true });

for (const file of fs.readdirSync(path.join(src, 'pages')).filter((f) => f.endsWith('.html'))) {
  const raw = fs.readFileSync(path.join(src, 'pages', file), 'utf8').replace(/\r\n/g, '\n');
  // Each page starts with: <!-- title: ... \n description: ... -->
  const meta = raw.match(/^<!--\s*title:\s*(.+)\n\s*description:\s*(.+?)\s*-->\n/);
  if (!meta) throw new Error(`${file} is missing its title/description comment`);

  // The 404 page can be served from any URL, so its links start at
  // basePath (change it in site.config.json if the site lives in a subfolder).
  const base = file === '404.html' ? basePath(config.basePath) : '';
  const values = { ...safeConfig, root: base };
  const navHtml = nav
    .map(([href, label]) => {
      const current = href === file ? ' aria-current="page"' : '';
      return `<li><a href="${base}${href}"${current}>${label}</a></li>`;
    })
    .join('\n          ');

  const html = fill(
    layout,
    {
      ...values,
      title: fill(escapeHtml(meta[1].trim()), values, file),
      description: fill(escapeHtml(meta[2]), values, file),
      nav: navHtml,
      content: fill(raw.slice(meta[0].length), values, file),
    },
    'layout.html'
  );
  fs.writeFileSync(path.join(out, file), html);
  console.log(`built site/${file}`);
}
