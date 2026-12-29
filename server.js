const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 9090;
const server = http.createServer((req, res) => {
  let file = path.dirname('.') + req.url;
  if (file === '.') file = 'index.html';
  if (file.endsWith('/')) file += 'index.html';
  
  fs.readFile(file, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
    } else {
      const contentType = file.endsWith('.html') ? 'text/html' :
                        file.endsWith('.css') ? 'text/css' :
                        file.endsWith('.js') ? 'application/javascript' :
                        file.endsWith('.png') ? 'image/png' :
                        file.endsWith('.jpg') ? 'image/jpeg' : 'text/html';
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

server.listen(port, () => {
  console.log('Server running at http://localhost:' + port);
});