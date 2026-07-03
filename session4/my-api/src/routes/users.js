const router = require('express').Router();
const { getAllUsers, getUserById, updateProfile, blockUser, unblockUser, deleteUser } = require('../controllers/userController');
const { verifyToken } = require('../middleware/auth');
const { authorizeRole } = require('../middleware/rbac');

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.put('/profile', verifyToken, updateProfile);
router.put('/:id/block', verifyToken, authorizeRole('admin'), blockUser);
router.put('/:id/unblock', verifyToken, authorizeRole('admin'), unblockUser);
router.delete('/:id', verifyToken, authorizeRole('admin'), deleteUser);

module.exports = router;