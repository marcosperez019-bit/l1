const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const sampleData = [
  { id: 1, name: 'Producto A', price: 10.5 },
  { id: 2, name: 'Producto B', price: 7.25 },
  { id: 3, name: 'Producto C', price: 12.0 }
];

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Max-Age', '86400');
}

function sendJson(res, data, status = 200) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

function sendHtmlFile(res, filePath) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, {'Content-Type': 'text/plain'});
      res.end('Error al leer el archivo de índice');
      return;
    }
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(data);
  });
}

function sendText(res, text, status = 200) {
  res.writeHead(status, {'Content-Type': 'text/plain; charset=utf-8'});
  res.end(text);
}

const server = http.createServer((req, res) => {
  setCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  const parsed = url.parse(req.url, true);
  const pathname = parsed.pathname || '/';

  if (req.method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
    const indexPath = path.join(__dirname, '..', 'index.html');
    return sendHtmlFile(res, indexPath);
  }

  if (req.method === 'GET' && pathname === '/api/catalogo') {
    return sendJson(res, sampleData);
  }

  if (req.method === 'GET' && pathname === '/health') {
    return sendText(res, 'ok');
  }

  return sendText(res, 'Not Found', 404);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`API server listening on http://0.0.0.0:${PORT}`);
});
