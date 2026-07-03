const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON(filename) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function writeJSON(filename, data) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

const db = {
  users: {
    findAll: () => readJSON('users.json'),
    findById: (id) => readJSON('users.json').find(u => u._id === id) || null,
    findOne: (predicate) => readJSON('users.json').find(predicate) || null,
    create: (doc) => {
      const all = readJSON('users.json');
      all.push(doc);
      writeJSON('users.json', all);
      return doc;
    },
    update: (id, updates) => {
      const all = readJSON('users.json');
      const idx = all.findIndex(u => u._id === id);
      if (idx === -1) return null;
      all[idx] = { ...all[idx], ...updates };
      writeJSON('users.json', all);
      return all[idx];
    },
    delete: (id) => {
      const all = readJSON('users.json');
      const filtered = all.filter(u => u._id !== id);
      writeJSON('users.json', filtered);
    },
  },

  projects: {
    findAll: () => readJSON('projects.json'),
    findById: (id) => readJSON('projects.json').find(p => p._id === id) || null,
    findOne: (predicate) => readJSON('projects.json').find(predicate) || null,
    findWhere: (predicate) => readJSON('projects.json').filter(predicate),
    create: (doc) => {
      const all = readJSON('projects.json');
      all.push(doc);
      writeJSON('projects.json', all);
      return doc;
    },
    update: (id, updates) => {
      const all = readJSON('projects.json');
      const idx = all.findIndex(p => p._id === id);
      if (idx === -1) return null;
      all[idx] = { ...all[idx], ...updates };
      writeJSON('projects.json', all);
      return all[idx];
    },
    delete: (id) => {
      const all = readJSON('projects.json');
      const filtered = all.filter(p => p._id !== id);
      writeJSON('projects.json', filtered);
    },
  },

  comments: {
    findAll: () => readJSON('comments.json'),
    findWhere: (predicate) => readJSON('comments.json').filter(predicate),
    create: (doc) => {
      const all = readJSON('comments.json');
      all.push(doc);
      writeJSON('comments.json', all);
      return doc;
    },
    delete: (id) => {
      const all = readJSON('comments.json');
      const filtered = all.filter(c => c._id !== id);
      writeJSON('comments.json', filtered);
    },
    deleteWhere: (predicate) => {
      const all = readJSON('comments.json');
      const filtered = all.filter(c => !predicate(c));
      writeJSON('comments.json', filtered);
    },
  },
};

module.exports = db;