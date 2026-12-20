'use strict';

const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateMovie } = require('./validate');
const { sendJson, sendNoContent, sendError, parseBody } = require('./utils');

const BASE_PATH = '/api/movies';

async function readJsonBody(req, res) {
  try {
    return await parseBody(req);
  } catch (err) {
    if (err.statusCode === 400) {
      sendError(res, 400, err.message);
      return null;
    }
    throw err;
  }
}

function getInfo(req, res) {
  sendJson(res, 200, {
    student: 'Samrat Zhasulan',
    group: 'SE-2537',
    variant: 2,
    resource: 'Movies',
    endpoints: [
      { method: 'GET', path: '/', description: 'API info' },
      { method: 'GET', path: BASE_PATH, description: 'List all movies (optional ?genre=<value>)' },
      { method: 'GET', path: `${BASE_PATH}/:id`, description: 'Get one movie by id' },
      { method: 'POST', path: BASE_PATH, description: 'Create a new movie' },
      { method: 'PUT', path: `${BASE_PATH}/:id`, description: 'Replace an existing movie' },
      { method: 'PATCH', path: `${BASE_PATH}/:id`, description: 'Partially update an existing movie' },
      { method: 'DELETE', path: `${BASE_PATH}/:id`, description: 'Delete a movie' },
    ],
  });
}

async function listMovies(req, res, { query }) {
  const movies = await readAll();
  const genreParam = query.get('genre');

  let result = movies;
  if (genreParam !== null && genreParam.trim() !== '') {
    const targetGenre = genreParam.trim().toLowerCase();
    result = movies.filter((movie) => String(movie.genre).toLowerCase() === targetGenre);
  }

  sendJson(res, 200, { count: result.length, data: result });
}

async function getMovieById(req, res, { id }) {
  const movies = await readAll();
  const movie = movies.find((item) => item.id === id);

  if (!movie) {
    sendError(res, 404, 'Movie not found');
    return;
  }

  sendJson(res, 200, { data: movie });
}

async function createMovie(req, res) {
  const body = await readJsonBody(req, res);
  if (!body) {
    return;
  }

  const { errors, data } = validateMovie(body, { partial: false });
  if (errors.length > 0) {
    sendError(res, 400, 'Validation failed', errors);
    return;
  }

  const now = new Date().toISOString();
  const movie = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const movies = await readAll();
  movies.push(movie);
  await writeAll(movies);

  sendJson(res, 201, { data: movie }, { Location: `${BASE_PATH}/${movie.id}` });
}

async function replaceMovie(req, res, { id }) {
  const movies = await readAll();
  const index = movies.findIndex((item) => item.id === id);

  // Check existence first (404) before validating the request body (400)
  if (index === -1) {
    sendError(res, 404, 'Movie not found');
    return;
  }

  const body = await readJsonBody(req, res);
  if (!body) {
    return;
  }

  const { errors, data } = validateMovie(body, { partial: false });
  if (errors.length > 0) {
    sendError(res, 400, 'Validation failed', errors);
    return;
  }

  const existing = movies[index];
  const updated = {
    id: existing.id,
    ...data,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  movies[index] = updated;
  await writeAll(movies);

  sendJson(res, 200, { data: updated });
}

async function updateMovie(req, res, { id }) {
  const movies = await readAll();
  const index = movies.findIndex((item) => item.id === id);

  // Check existence first (404) before validating the request body (400)
  if (index === -1) {
    sendError(res, 404, 'Movie not found');
    return;
  }

  const body = await readJsonBody(req, res);
  if (!body) {
    return;
  }

  const { errors, data } = validateMovie(body, { partial: true });
  if (errors.length > 0) {
    sendError(res, 400, 'Validation failed', errors);
    return;
  }

  const existing = movies[index];
  const updated = {
    ...existing,
    ...data,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  movies[index] = updated;
  await writeAll(movies);

  sendJson(res, 200, { data: updated });
}

async function deleteMovie(req, res, { id }) {
  const movies = await readAll();
  const index = movies.findIndex((item) => item.id === id);

  if (index === -1) {
    sendError(res, 404, 'Movie not found');
    return;
  }

  movies.splice(index, 1);
  await writeAll(movies);

  sendNoContent(res);
}

module.exports = {
  BASE_PATH,
  getInfo,
  listMovies,
  getMovieById,
  createMovie,
  replaceMovie,
  updateMovie,
  deleteMovie,
};
