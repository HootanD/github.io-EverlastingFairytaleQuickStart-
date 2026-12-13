const http = require('node:http');

const port = process.env.PORT || 3000;
const server = http.createServer((_request, response) => {
  response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
  response.end('Everlasting Fairytale QuickStart is running.\n');
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
