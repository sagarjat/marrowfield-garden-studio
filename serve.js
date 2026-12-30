// Local preview only (not a production server). Usage: node serve.js [port]
const http = require('http');
const fs = require('fs');
const path = require('path');
const basePath = require('./base-path');

const dir = path.join(__dirname, 'site');
const port = Number(process.argv[2]) || 8080;
// Serve under the same subfolder the live site will use, e.g. /repository-name/
const base = basePath(require('./site.config.json').basePath);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
};

http
  .createServer((req, res) => {
    let file;
    try {
      const url = decodeURIComponent(req.url.split('?')[0]);
      if (base !== '/' && (url === '/' || url === base.slice(0, -1))) {
        res.writeHead(302, { Location: base }).end();
        return;
      }
      // Anything outside the base path is "not found", as it would be on the live host.
      file = path.join(dir, url.startsWith(base) ? url.slice(base.length) : '__outside_base__');
    } catch {
      res.writeHead(400).end('Bad request');
      return;
    }
    if (file !== dir && !file.startsWith(dir + path.sep)) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');

    let status = 200;
    if (!fs.existsSync(file)) {
      status = 404;
      file = path.join(dir, '404.html');
    }
    if (!fs.existsSync(file)) {
      res.writeHead(404).end('Not found. Run "node build.js" first.');
      return;
    }
    res.writeHead(status, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, '127.0.0.1', () => console.log(`Preview at http://127.0.0.1:${port}${base}  (Ctrl+C to stop)`));
