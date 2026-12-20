'use strict';

const {
  BASE_PATH,
  getInfo,
  listMovies,
  getMovieById,
  createMovie,
  replaceMovie,
  updateMovie,
  deleteMovie,
} = require('./handlers');
const { sendError } = require('./utils');

const ROOT_METHODS = {
  GET: getInfo,
};

const COLLECTION_METHODS = {
  GET: listMovies,
  POST: createMovie,
};

const ITEM_METHODS = {
  GET: getMovieById,
  PUT: replaceMovie,
  PATCH: updateMovie,
  DELETE: deleteMovie,
};

function normalizePathname(pathname) {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function matchRoute(pathname) {
  if (pathname === '/') {
    return { methods: ROOT_METHODS, params: {} };
  }

  if (pathname === BASE_PATH) {
    return { methods: COLLECTION_METHODS, params: {} };
  }

  const prefix = `${BASE_PATH}/`;
  if (pathname.startsWith(prefix)) {
    const idSegment = pathname.slice(prefix.length);
    if (idSegment && !idSegment.includes('/')) {
      return { methods: ITEM_METHODS, params: { rawId: idSegment } };
    }
  }

  return null;
}

async function route(req, res) {
  const host = req.headers.host || 'localhost';
  const parsedUrl = new URL(req.url || '/', `http://${host}`);
  const pathname = normalizePathname(parsedUrl.pathname);

  const matched = matchRoute(pathname);
  if (!matched) {
    sendError(res, 404, 'Route not found');
    return;
  }

  const method = (req.method || 'GET').toUpperCase();
  const handler = matched.methods[method];

  if (!handler) {
    const allow = Object.keys(matched.methods).join(', ');
    sendError(res, 405, `Method ${method} not allowed`, undefined, { Allow: allow });
    return;
  }

  let id;
  if (matched.params.rawId !== undefined) {
    try {
      id = decodeURIComponent(matched.params.rawId);
    } catch {
      sendError(res, 400, 'Invalid movie id encoding');
      return;
    }
  }

  await handler(req, res, { id, query: parsedUrl.searchParams });
}

module.exports = {
  route,
};
