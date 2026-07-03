const db = require('../utils/dataStore');

function safeUser(user) {
  const { password, ...rest } = user;
  return rest;
}

function getAllUsers(req, res) {
  const users = db.users.findAll().map(safeUser);
  res.json(users);
}

function getUserById(req, res) {
  const user = db.users.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(safeUser(user));
}

function updateProfile(req, res) {
  const { name, skills, bio, github, linkedin, avatar } = req.body;
  const updated = db.users.update(req.user.id, { name, skills, bio, github, linkedin, avatar });
  if (!updated) return res.status(404).json({ message: 'User not found' });
  res.json(safeUser(updated));
}

function blockUser(req, res) {
  const user = db.users.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  if (user.role === 'admin') return res.status(400).json({ message: 'Cannot block admin' });
  const updated = db.users.update(req.params.id, { isBlocked: true });
  res.json({ message: 'User blocked', user: safeUser(updated) });
}

function unblockUser(req, res) {
  const user = db.users.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const updated = db.users.update(req.params.id, { isBlocked: false });
  res.json({ message: 'User unblocked', user: safeUser(updated) });
}

function deleteUser(req, res) {
  const user = db.users.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  db.users.delete(req.params.id);
  db.projects.findWhere(p => p.ownerId === req.params.id).forEach(p => {
    db.comments.deleteWhere(c => c.projectId === p._id);
    db.projects.delete(p._id);
  });
  res.json({ message: 'User deleted' });
}

module.exports = { getAllUsers, getUserById, updateProfile, blockUser, unblockUser, deleteUser };
