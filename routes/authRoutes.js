const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

const { validateRegister, validateLogin } = require('../middleware/validate');
const protect = require('../middleware/authMiddleware');

router.post(
  '/register',
  validateRegister, 
  authController.register 
);


router.post(
  '/login',
  validateLogin, 
  authController.login 
);


router.post(
  '/logout',
  protect, 
  authController.logout 
);

router.post(
  '/refresh',
  protect, 
  authController.refreshToken 
);


router.get(
  '/me',
  protect, 
  authController.getMe 
);

router.get(
  '/check',
  protect, 
  (req, res) => {
    res.status(200).json({
      success: true,
      message: 'التوكن صالح',
      user: {
        id: req.user._id,
        email: req.user.email,
        role: req.user.role
      }
    });
  }
);

module.exports = router;