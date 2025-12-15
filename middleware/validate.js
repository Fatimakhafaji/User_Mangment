
const { registerSchema, loginSchema, updateUserSchema } = require('../validation/userValidation');

const validate = (schemaName) => {
    return (req, res, next) => {
        let schema;
        
        switch(usertask_db) {
            case 'register':
                schema = registerSchema;
                break;
            case 'login':
                schema = loginSchema;
                break;
            case 'update':
                schema = updateUserSchema;
                break;
            default:
                return res.status(400).json({
                    success: false,
                    message: 'Schema غير معروف'
                });
        }
        
        const { error , value} = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true,
            allowUnknown : false
           });
        
        if (error) {
            const errors = error.details.map(detail =>  {

        const field = detail.context.label || detail.path[0];
        
        switch (detail.type) {
          case 'string.empty':
            return `حقل ${field} مطلوب`;
          case 'string.min':
            return `${field} يجب أن يكون على الأقل ${detail.context.limit} أحرف`;
          case 'string.email':
            return `${field} يجب أن يكون بريداً إلكترونياً صالحاً`;
          case 'string.pattern.base':
            return detail.context.message || `تنسيق ${field} غير صالح`;
          case 'any.only':
            return `كلمة المرور وتأكيدها غير متطابقين`;
          case 'any.required':
            return `حقل ${field} مطلوب`;
          default:
            return detail.message;
        }
      });
            return res.status(400).json({
                success: false,
                message: 'خطأ في التحقق من البيانات',
                errors: errors
            });
        }
        req.body = value;
        next();
    };
};

const validateRegister = (req, res, next) => {
  validate('register')(req, res, (err) => {
    if (err) return next(err);
    if (req.body.password !== req.body.passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: 'كلمات المرور غير متطابقة'
      });
    }
    next();
  });
};

const validateLogin = validate('login');


const validateUpdate = (req, res, next) => {
  
  if (req.body.role && req.user?.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'غير مصرح لك بتغيير الدور'
    });
  }
  
  
  validate('update')(req, res, next);
};

module.exports = {
  validate,
  validateRegister,
  validateLogin,
  validateUpdate
};
