const { v4: uuidv4 } = require('uuid');
const db = require('../utils/dataStore');

function getCommentsByProject(req, res) {
    const { projectId } = req.params;
    const comments = db.comments.findWhere({ projectId });
    res.json(comments);
}

function addComment(req, res) {
    const { message } = req.body;

    if (!message || !message.trim()) {
        return res.status(400).json({ message: 'Message is required' });
    }
    const project = db.projects.findById(req.params.projectId);
    if(!project) {
        return res.status(404).json({ message: 'Project not found' });
    }
    const comment=db.comments.create({
        _id: uuidv4(),
        projectId: req.params.projectId,
        userId: req.user._id,
        userName: req.user.name,
        message: message.trim(),
        createdAt: new Date().toISOString(),
    })
    res.status(201).json(comment);
}

function deleteComment(req, res) {
    const { commentId } = req.params;
    const comment = db.comments.findById(commentId);
    if (!comment) {
        return res.status(404).json({ message: 'Comment not found' });
    }
    if (comment.userId !== req.user._id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'You are not authorized to delete this comment' });
    }
    db.comments.delete(commentId);
    res.json({ message: 'Comment deleted successfully' });
}

module.exports = { getCommentsByProject, addComment, deleteComment };