const express = require('express');
const router = express.Router();
const { register, login, getMe, getAllUsers, deleteUser, toggleAdminRole } = require('../controllers/authController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/me', authMiddleware, getMe);

// Admin-only user management routes
router.get('/users', authMiddleware, adminMiddleware, getAllUsers);
router.delete('/users/:id', authMiddleware, adminMiddleware, deleteUser);
router.put('/users/:id/role', authMiddleware, adminMiddleware, toggleAdminRole);

module.exports = router;