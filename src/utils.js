'use strict';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
};

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, { ...JSON_HEADERS, ...extraHeaders });
  res.end(body);
}

function sendNoContent(res) {
  res.writeHead(204);
  res.end();
}

function sendError(res, status, message, details, extraHeaders = {}) {
  const error = { status, message };
  if (Array.isArray(details)) {
    error.details = details;
  }
  sendJson(res, status, { error }, extraHeaders);
}

function createBadRequestError(message) {
  const err = new Error(message);
  err.statusCode = 400;
  return err;
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];

    req.on('data', (chunk) => {
      chunks.push(chunk);
    });

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        reject(createBadRequestError('Request body must be a valid JSON object'));
        return;
      }

      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        reject(createBadRequestError('Invalid JSON format'));
        return;
      }

      if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
        reject(createBadRequestError('Request body must be a JSON object'));
        return;
      }

      resolve(parsed);
    });

    req.on('error', () => {
      reject(createBadRequestError('Failed to read request body'));
    });
  });
}

module.exports = {
  sendJson,
  sendNoContent,
  sendError,
  parseBody,
};
