//const { required } = require('joi');
const mongoose = require ('mongoose');
const userSchema = mongoose.Schema({
    name:{
        type:String,
        required :[true , 'enter your name please'],
        trim : true,
        minlength :[3,'name must be at least 3 characters long']},
    email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [8,'Password must be at least 8 characters long'],
    select: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  }
}, { timestamps: true });
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});
userSchema.index({ email: 1 });
userSchema.index({ role : 1});

module.exports = mongoose.model('User', userSchema);