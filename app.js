const express = require ('express');
const dotenv = require ('dotenv');
const cors = require ('cors');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');  

app.use('/api/auth', authRoutes);  
app.use('/api/users', userRoutes); 


app.get('/', (req, res) => {
  res.json({
    message: 'مرحباً في نظام إدارة المستخدمين',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        me: 'GET /api/auth/me',
        logout: 'POST /api/auth/logout'
      },
      users: {
        profile: 'GET /api/users/profile',
        update: 'PUT /api/users/profile',
        delete: 'DELETE /api/users/profile',
        getAll: 'GET /api/users/all (admin only)'
      }
    }
  });
});

module.exports = app;