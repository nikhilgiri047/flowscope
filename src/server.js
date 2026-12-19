'use strict';

const http = require('http');
const advanced = require('./advanced.js');

const PORT = process.env.PORT || 3456;

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); }
      catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

function sendJson(res, data, status = 200) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' });
    res.end();
    return;
  }

  const url = req.url.split('?')[0];

  if (url === '/' || url === '/health') {
    sendJson(res, { status: 'ok', name: 'flowscope', version: '1.0.0' });
    return;
  }

  if (url === '/api/analyze' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      const report = advanced.generateFlowReport(body);
      sendJson(res, report);
    } catch (e) {
      sendJson(res, { error: e.message }, 400);
    }
    return;
  }

  if (url === '/api/profile' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      sendJson(res, advanced.profileData(body.data || []));
    } catch (e) {
      sendJson(res, { error: e.message }, 400);
    }
    return;
  }

  if (url === '/api/queueing' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      sendJson(res, advanced.mm1Queue(body.arrivalRate || 10, body.serviceRate || 20));
    } catch (e) {
      sendJson(res, { error: e.message }, 400);
    }
    return;
  }

  sendJson(res, { error: 'Not found' }, 404);
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`flowscope server running on http://localhost:${PORT}`);
  });
}

module.exports = server;
