import { createServer } from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { extname, isAbsolute, join, normalize, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(join(fileURLToPath(new URL('.', import.meta.url)), '..'));
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };

createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const requestPath = normalize(path.replace(/^\/+/, '') || 'index.html');
    let file = resolve(root, requestPath);
    const resolvedRelative = relative(root, file);
    if (isAbsolute(resolvedRelative) || resolvedRelative === '..' || resolvedRelative.startsWith(`..${process.platform === 'win32' ? '\\' : '/'}`)) throw new Error('Invalid path');
    if (path.endsWith('/')) file = join(file, 'index.html');
    const content = await readFile(file);
    response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    response.end(content);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('No encontramos esa página.');
  }
}).listen(4173, '127.0.0.1', () => console.log('Buen Punto disponible en http://127.0.0.1:4173'));
