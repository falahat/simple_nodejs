const http = require('http');
const server = require('./index');

const port = 8080;

// Start the server for testing
server.listen(port, () => {
  console.log(`Test server running at http://localhost:${port}/`);

  const options = {
    hostname: 'localhost',
    port: port,
    path: '/hello',
    method: 'GET',
  };

  const req = http.request(options, res => {
    let data = '';

    res.on('data', chunk => {
      data += chunk;
    });

    res.on('end', () => {
      console.log('Response status:', res.statusCode);
      console.log('Response body:', data);

      server.close(() => {
        if (res.statusCode === 200 && data === 'Hello World!') {
          console.log('PASS: /hello returned correct response.');
          process.exit(0);
        } else {
          console.error('FAIL: Unexpected response.');
          process.exit(1);
        }
      });
    });
  });

  req.on('error', error => {
    console.error('Error making request:', error);
    server.close();
    process.exit(1);
  });

  req.end();
});
