
const validate = require('../middleware/validate');
const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUsers,
  updateUser,
  deleteUser, 
  getProfile
} = require('./controllers/userController');
const protect = require('../middleware/auth');
const admin = require('./middleware/admin');
const validate = require('../middleware/validate');

router.post('/register', validate(registerSchema), registerUser);
router.post('/login', validate(loginSchema), loginUser);

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateUser);
router.delete('/profile', protect, deleteUser);

// Protected routes
router.get('/all', protect, admin, getUsers);
router.put('/:id', protect, updateUser);
router.delete('/:id', protect, admin, deleteUser);

module.exports = router;