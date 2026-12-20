'use strict';

const MIN_YEAR = 1888;
const MIN_RATING = 0;
const MAX_RATING = 10;

function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function validateMovie(body, { partial = false } = {}) {
  const errors = [];
  const data = {};
  const currentYear = new Date().getFullYear();

  if (!partial || hasOwn(body, 'title')) {
    if (!hasOwn(body, 'title') || body.title === undefined) {
      errors.push('title is required');
    } else if (typeof body.title !== 'string' || body.title.trim() === '') {
      errors.push('title must be a non-empty string');
    } else {
      data.title = body.title.trim();
    }
  }

  if (!partial || hasOwn(body, 'genre')) {
    if (!hasOwn(body, 'genre') || body.genre === undefined) {
      errors.push('genre is required');
    } else if (typeof body.genre !== 'string' || body.genre.trim() === '') {
      errors.push('genre must be a non-empty string');
    } else {
      data.genre = body.genre.trim();
    }
  }

  if (hasOwn(body, 'year') && body.year !== undefined) {
    if (
      typeof body.year !== 'number' ||
      !Number.isInteger(body.year) ||
      body.year < MIN_YEAR ||
      body.year > currentYear
    ) {
      errors.push(`year must be an integer between ${MIN_YEAR} and ${currentYear}`);
    } else {
      data.year = body.year;
    }
  }

  if (hasOwn(body, 'rating') && body.rating !== undefined) {
    if (
      typeof body.rating !== 'number' ||
      !Number.isFinite(body.rating) ||
      body.rating < MIN_RATING ||
      body.rating > MAX_RATING
    ) {
      errors.push(`rating must be a number between ${MIN_RATING} and ${MAX_RATING}`);
    } else {
      data.rating = body.rating;
    }
  }

  return { errors, data };
}

module.exports = {
  MIN_YEAR,
  MIN_RATING,
  MAX_RATING,
  validateMovie,
};
