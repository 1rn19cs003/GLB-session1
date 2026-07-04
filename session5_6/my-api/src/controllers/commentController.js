const { v4: uuidv4 } = require('uuid');
const db = require('../utils/dataStore');

async function getCommentsByProject(req, res) {
  try {
    const { projectId } = req.params;
    const comments = await db.comments.findWhere({ projectId });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function addComment(req, res) {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
        return res.status(400).json({ message: 'Message is required' });
    }
    const project = await db.projects.findById(req.params.projectId);
    if(!project) {
        return res.status(404).json({ message: 'Project not found' });
    }
    const comment = await db.comments.create({
        _id: uuidv4(),
        projectId: req.params.projectId,
        userId: req.user._id || req.user.id,
        userName: req.user.name,
        message: message.trim(),
        createdAt: new Date(),
    });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function deleteComment(req, res) {
  try {
    const { commentId } = req.params;
    const comment = await db.comments.findById(commentId);
    if (!comment) {
        return res.status(404).json({ message: 'Comment not found' });
    }
    
    const currentUserId = req.user.id || req.user._id;
    
    if (comment.userId !== currentUserId && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'You are not authorized to delete this comment' });
    }
    
    await db.comments.delete(commentId);
    res.json({ message: 'Comment deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

module.exports = { getCommentsByProject, addComment, deleteComment };