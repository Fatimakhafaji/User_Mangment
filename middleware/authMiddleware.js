const jwt = require('jsonwebtoken');
const User = require('./models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.id) {
      return res.status(401).json({ success: false, message: 'Token invalid' });
    }
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    req.user._id = decoded.id;
    req.user.role = req.user.role;
    next();
  } catch (err) {
    let message = 'Not authorized, token failed';
    if (err.name === 'TokenExpiredError') {
      message = 'try login again';
    }else if (err.name === 'JsonWebTokenError') {
      message = 'Token is invalid';
    }
    res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

module.exports = protect;