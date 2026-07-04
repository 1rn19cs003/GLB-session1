const db = require('../utils/dataStore');

function safeUser(user) {
  const { password, ...rest } = user;
  return rest;
}

async function getAllUsers(req, res) {
  try {
    const users = (await db.users.findAll()).map(safeUser);
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function getUserById(req, res) {
  try {
    const user = await db.users.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(safeUser(user));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function updateProfile(req, res) {
  try {
    const { name, skills, bio, github, linkedin, avatar } = req.body;
    const updated = await db.users.update(req.user.id, { name, skills, bio, github, linkedin, avatar });
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json(safeUser(updated));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function blockUser(req, res) {
  try {
    const user = await db.users.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.role === 'admin') return res.status(400).json({ message: 'Cannot block admin' });
    const updated = await db.users.update(req.params.id, { isBlocked: true });
    res.json({ message: 'User blocked', user: safeUser(updated) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function unblockUser(req, res) {
  try {
    const user = await db.users.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const updated = await db.users.update(req.params.id, { isBlocked: false });
    res.json({ message: 'User unblocked', user: safeUser(updated) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function deleteUser(req, res) {
  try {
    const user = await db.users.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    await db.users.delete(req.params.id);
    
    const userProjects = await db.projects.findWhere({ ownerId: req.params.id });
    for (const p of userProjects) {
      await db.comments.deleteWhere({ projectId: p._id });
      await db.projects.delete(p._id);
    }
    
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

module.exports = { getAllUsers, getUserById, updateProfile, blockUser, unblockUser, deleteUser };
