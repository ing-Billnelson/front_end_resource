const fs = require('fs');
const http = require('http');

const boundary = '--------------------------123456789012345678901234';

const postData = 
"--" + boundary + "\r\n" +
"Content-Disposition: form-data; name=\"file\"; filename=\"test.txt\"\r\n" +
"Content-Type: text/plain\r\n\r\n" +
"Hello World\r\n" +
"--" + boundary + "--\r\n";

const options = {
  hostname: 'localhost',
  port: 8080,
  path: '/api/v1/tiers/7351debd-220f-4bbf-b823-f1890b54ba7c/documents?documentType=REGISTRE_COMMERCE&label=RC%202024',
  method: 'POST',
  headers: {
    'Content-Type': 'multipart/form-data; boundary=' + boundary,
    'Content-Length': Buffer.byteLength(postData),
    'X-Tenant-ID': '7351debd-220f-4bbf-b823-f1890b54ba7c',
    'Authorization': 'Basic YWRtaW46YWRtaW4=' // Just guessing basic auth won't work if they use Bearer token.
  }
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  res.setEncoding('utf8');
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log(`BODY: ${body}`));
});

req.on('error', (e) => console.error(`problem with request: ${e.message}`));
req.write(postData);
req.end();
