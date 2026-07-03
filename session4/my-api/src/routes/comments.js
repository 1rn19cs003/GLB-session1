const router = require('express').Router({ mergeParams: true });
const { getCommentsByProject, addComment, deleteComment } = require('../controllers/commentController');
const { verifyToken } = require('../middleware/auth');

router.get('/', getCommentsByProject);
router.post('/', verifyToken, addComment);
router.delete('/:id', verifyToken, deleteComment);

module.exports = router;