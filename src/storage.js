'use strict';

const fs = require('fs/promises');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'movies.json');

async function ensureFile() {
  try {
    await fs.access(DATA_FILE);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DATA_FILE, '[]\n', 'utf8');
      return;
    }
    throw err;
  }
}

async function readAll() {
  await ensureFile();
  const content = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(content);
}

async function writeAll(movies) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(movies, null, 2) + '\n', 'utf8');
}

module.exports = {
  DATA_FILE,
  readAll,
  writeAll,
};
