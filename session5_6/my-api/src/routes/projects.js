const router = require('express').Router();
const { getAllProjects, getProjectById, createProject, updateProject, deleteProject, toggleLike } = require('../controllers/projectController');
const { verifyToken } = require('../middleware/auth');

router.get('/', getAllProjects);
router.get('/:id', getProjectById);
router.post('/', verifyToken, createProject);
router.put('/:id', verifyToken, updateProject);
router.delete('/:id', verifyToken, deleteProject);
router.post('/:id/like', verifyToken, toggleLike);

module.exports = router;