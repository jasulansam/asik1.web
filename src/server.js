'use strict';

const http = require('http');
const { route } = require('./router');
const { sendError } = require('./utils');

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  const pathOnly = (req.url || '/').split('?')[0];

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${pathOnly} ${res.statusCode} - ${duration}ms`);
  });

  try {
    await route(req, res);
  } catch (err) {
    console.error('Unexpected server error:', err);
    if (!res.headersSent) {
      sendError(res, 500, 'Internal server error');
    } else {
      res.end();
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
