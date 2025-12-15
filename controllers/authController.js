
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

const register = async (req, res) => {
  try {
    const { name, email, password, passwordConfirm } = req.body;

    console.log('📝 محاولة تسجيل مستخدم جديد:', { email, name });

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'البريد الإلكتروني مسجل مسبقاً'
      });
    }

   
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message: 'كلمة المرور يجب أن تحتوي على 8 أحرف على الأقل، حرف كبير، حرف صغير، ورقم'
      });
    }
    if (password !== passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: 'كلمات المرور غير متطابقة'
      });
    }


    const hashedPassword = await bcrypt.hash(password, 12);

  
    const user = await User.create({
      name,
      email,
      password: hashedPassword,

    });


    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: 'تم إنشاء الحساب بنجاح ',
      token: token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
      }
    });

    console.log('تم تسجيل مستخدم جديد:', user.email);

  } catch (error) {
    console.error(' خطأ في التسجيل:', error.message);
    
 
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'البريد الإلكتروني مسجل مسبقاً'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'حدث خطأ في السيرفر أثناء التسجيل',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('🔑 محاولة تسجيل دخول:', email);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'الرجاء إدخال البريد الإلكتروني وكلمة المرور'
      });
    }

    const user = await User.findOne({ email }).select('+password');
    
   
    if (!user) {
      console.log(' محاولة دخول ببريد غير موجود:', email);
      return res.status(401).json({
        success: false,
        message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    
    if (!isPasswordCorrect) {
      console.log(' كلمة مرور خاطئة للمستخدم:', email);
      return res.status(401).json({
        success: false,
        message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
      });
    }

    user.lastLogin = Date.now();
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user._id, user.role);


    res.status(200).json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح ',
      token: token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        lastLogin: user.lastLogin
      }
    });

    console.log('تم تسجيل دخول بنجاح:', user.email);

  } catch (error) {
    console.error('خطأ في تسجيل الدخول:', error.message);
    
    res.status(500).json({
      success: false,
      message: 'حدث خطأ في السيرفر أثناء تسجيل الدخول',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const logout = (req, res) => {
  try {
    console.log('👋 تسجيل خروج للمستخدم:', req.user?.email);
    
    res.status(200).json({
      success: true,
      message: 'تم تسجيل الخروج بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'حدث خطأ أثناء تسجيل الخروج'
    });
  }
};
const refreshToken = async (req, res) => {
  try {
    const { oldToken } = req.body;
    
    if (!oldToken) {
      return res.status(400).json({
        success: false,
        message: 'التوكن القديم مطلوب'
      });
    }
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'غير مصرح، يرجى تسجيل الدخول أولاً'
      });
    }

   
    const newToken = generateToken(req.user._id, req.user.role);

    res.status(200).json({
      success: true,
      message: 'تم تجديد التوكن بنجاح',
      token: newToken
    });

  } catch (error) {
    console.error(' خطأ في تجديد التوكن:', error.message);
    
    res.status(500).json({
      success: false,
      message: 'حدث خطأ في تجديد التوكن'
    });
  }
};

const getMe = async (req, res) => {
  try {
    const user = req.user;
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'المستخدم غير موجود'
      });
    }

    res.status(200).json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });

  } catch (error) {
    console.error(' خطأ في جلب بيانات المستخدم:', error.message);
    
    res.status(500).json({
      success: false,
      message: 'حدث خطأ في جلب البيانات'
    });
  }
};

module.exports = {
  register,
  login,
  logout,
  refreshToken,
  getMe
};