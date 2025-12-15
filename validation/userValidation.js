const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(3).required().messages({
    'string.min': 'الاسم يجب أن يكون 3 أحرف على الأقل',
    'any.required': 'الاسم مطلوب'
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'البريد الإلكتروني غير صالح',
    'any.required': 'البريد الإلكتروني مطلوب'
  }),
  password: Joi.string()
    .min(8)
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)'))
    .required()
    .messages({
      'string.min': 'كلمة المرور يجب أن تكون 8 أحرف على الأقل',
      'string.pattern.base': 'كلمة المرور يجب أن تحتوي على حرف كبير، حرف صغير، ورقم',
      'any.required': 'كلمة المرور مطلوبة'
    }),
  passwordConfirm: Joi.any().equal(Joi.ref('password'))
    .required()
    .label('تأكيد كلمة المرور')
    .messages({ 
      'any.only': 'كلمة المرور وتأكيدها غير متطابقين',
      'any.required': 'تأكيد كلمة المرور مطلوب'
    })
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'البريد الإلكتروني غير صالح',
    'any.required': 'البريد الإلكتروني مطلوب'
  }),
  password: Joi.string().required().messages({
    'any.required': 'كلمة المرور مطلوبة'
  })
});


const updateUserSchema = Joi.object({
  name: Joi.string().min(3).messages({
    'string.min': 'الاسم يجب أن يكون 3 أحرف على الأقل'
  }),
  email: Joi.string().email().messages({
    'string.email': 'البريد الإلكتروني غير صالح'
  }),
  role: Joi.string().valid('user', 'admin').messages({
    'any.only': 'الدور يجب أن يكون إما user أو admin'
  })
}).min(1).messages({ 
  'object.min': 'يجب تحديث حقل واحد على الأقل'
});

module.exports = { 
  registerSchema, 
  loginSchema, 
  updateUserSchema 
};