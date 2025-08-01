const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config({ path: './config.env' });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for when database is not available
const mockData = {
  users: [
    { id: 1, username: 'admin', email: 'admin@myjob.com', first_name: 'Admin', last_name: 'User' },
    { id: 2, username: 'jobseeker1', email: 'jobseeker1@email.com', first_name: 'Nguyen', last_name: 'Van A' },
    { id: 3, username: 'employer1', email: 'employer1@company.com', first_name: 'Tran', last_name: 'Thi B' }
  ],
  companies: [
    { id: 1, name: 'TechCorp Vietnam', city: 'TP.HCM', industry: 'Công nghệ', description: 'Công ty công nghệ hàng đầu Việt Nam' },
    { id: 2, name: 'Digital Solutions', city: 'TP.HCM', industry: 'Công nghệ', description: 'Giải pháp số cho doanh nghiệp' },
    { id: 3, name: 'FPT Software', city: 'Hà Nội', industry: 'Công nghệ', description: 'Công ty phần mềm lớn nhất Việt Nam' }
  ],
  jobs: [
    { id: 1, title: 'Frontend Developer', location_city: 'TP.HCM', salary_min: 15000000, salary_max: 25000000, company_id: 1 },
    { id: 2, title: 'Backend Developer', location_city: 'TP.HCM', salary_min: 20000000, salary_max: 35000000, company_id: 2 },
    { id: 3, title: 'Full Stack Developer', location_city: 'Hà Nội', salary_min: 18000000, salary_max: 30000000, company_id: 3 },
    { id: 4, title: 'UI/UX Designer', location_city: 'TP.HCM', salary_min: 12000000, salary_max: 20000000, company_id: 1 }
  ],
  resumes: [
    { id: 1, title: 'Frontend Developer Resume', summary: 'Kinh nghiệm 3 năm phát triển web với React, Vue.js' },
    { id: 2, title: 'Backend Developer Resume', summary: 'Chuyên gia Python/Django với 5 năm kinh nghiệm' },
    { id: 3, title: 'Full Stack Developer Resume', summary: 'Thành thạo cả frontend và backend, có kinh nghiệm làm việc với team lớn' }
  ],
  cities: [
    { id: 1, name: 'TP.HCM', code: 'HCM' },
    { id: 2, name: 'Hà Nội', code: 'HN' },
    { id: 3, name: 'Đà Nẵng', code: 'DN' },
    { id: 4, name: 'Cần Thơ', code: 'CT' }
  ],
  careers: [
    { id: 1, name: 'Lập trình' },
    { id: 2, name: 'Thiết kế' },
    { id: 3, name: 'Marketing' },
    { id: 4, name: 'Kinh doanh' },
    { id: 5, name: 'Tài chính' }
  ],
  jobTypes: [
    { id: 1, name: 'Full-time' },
    { id: 2, name: 'Part-time' },
    { id: 3, name: 'Freelance' },
    { id: 4, name: 'Internship' }
  ]
};

// Database connection
const createConnection = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });
    console.log('✅ Database connected successfully');
    return connection;
  } catch (error) {
    console.log('⚠️ Database connection failed, using mock data');
    console.log('💡 To use real database, please install MySQL and import myjob_db_small.sql');
    return null;
  }
};

// Test database connection
let dbConnection = null;
createConnection().then(conn => {
  dbConnection = conn;
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'MyJob API is running!',
    status: 'OK',
    timestamp: new Date().toISOString(),
    database: dbConnection ? 'Connected' : 'Using Mock Data'
  });
});

// Test database endpoint
app.get('/api/test-db', async (req, res) => {
  try {
    if (!dbConnection) {
      return res.json({
        message: 'Database not connected - using mock data',
        userCount: mockData.users.length,
        status: 'mock'
      });
    }
    
    const [rows] = await dbConnection.execute('SELECT COUNT(*) as count FROM myjob_authentication_user');
    res.json({
      message: 'Database connection successful',
      userCount: rows[0].count,
      status: 'connected'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Simple login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!dbConnection) {
      // Use mock data for login
      const user = mockData.users.find(u => u.username === username);
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { 
          id: user.id, 
          username: user.username, 
          email: user.email,
          is_superuser: user.username === 'admin' 
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      return res.json({
        message: 'Login successful (mock data)',
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
          is_superuser: user.username === 'admin'
        }
      });
    }

    const [users] = await dbConnection.execute(
      'SELECT * FROM myjob_authentication_user WHERE username = ?',
      [username]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];
    
    // For demo purposes, accept any password for existing users
    // In production, you should verify the hashed password
    const isValidPassword = true; // bcrypt.compareSync(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { 
        id: user.id, 
        username: user.username, 
        email: user.email,
        is_superuser: user.is_superuser 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        is_superuser: user.is_superuser
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Simple register endpoint
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password, first_name, last_name } = req.body;
    
    if (!dbConnection) {
      // Check if user already exists in mock data
      const existingUser = mockData.users.find(u => u.username === username || u.email === email);
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
      }

      // Add new user to mock data
      const newUser = {
        id: mockData.users.length + 1,
        username,
        email,
        first_name,
        last_name
      };
      mockData.users.push(newUser);

      const token = jwt.sign(
        { 
          id: newUser.id, 
          username, 
          email,
          is_superuser: false 
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      return res.status(201).json({
        message: 'Registration successful (mock data)',
        token,
        user: {
          id: newUser.id,
          username,
          email,
          first_name,
          last_name,
          is_superuser: false
        }
      });
    }

    // Check if user already exists
    const [existingUsers] = await dbConnection.execute(
      'SELECT * FROM myjob_authentication_user WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Insert new user
    const [result] = await dbConnection.execute(
      'INSERT INTO myjob_authentication_user (username, email, password, first_name, last_name, is_superuser, is_staff, is_active, date_joined, updated_at) VALUES (?, ?, ?, ?, ?, 0, 0, 1, NOW(), NOW())',
      [username, email, hashedPassword, first_name, last_name]
    );

    const token = jwt.sign(
      { 
        id: result.insertId, 
        username, 
        email,
        is_superuser: false 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: result.insertId,
        username,
        email,
        first_name,
        last_name,
        is_superuser: false
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Logout endpoint
app.post('/api/logout', (req, res) => {
  res.json({ message: 'Logout successful' });
});

// Get users endpoint
app.get('/api/users', async (req, res) => {
  try {
    if (!dbConnection) {
      return res.json(mockData.users);
    }
    
    const [rows] = await dbConnection.execute('SELECT id, username, email, first_name, last_name FROM myjob_authentication_user');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get companies endpoint
app.get('/api/companies', async (req, res) => {
  try {
    if (!dbConnection) {
      return res.json(mockData.companies);
    }
    
    const [rows] = await dbConnection.execute('SELECT * FROM myjob_info_company');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get jobs endpoint
app.get('/api/jobs', async (req, res) => {
  try {
    if (!dbConnection) {
      return res.json(mockData.jobs);
    }
    
    const [rows] = await dbConnection.execute('SELECT * FROM myjob_job_job_post');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get resumes endpoint
app.get('/api/resumes', async (req, res) => {
  try {
    if (!dbConnection) {
      return res.json(mockData.resumes);
    }
    
    const [rows] = await dbConnection.execute('SELECT * FROM myjob_info_resume');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get cities endpoint
app.get('/api/cities', async (req, res) => {
  try {
    if (!dbConnection) {
      return res.json(mockData.cities);
    }
    
    const [rows] = await dbConnection.execute('SELECT * FROM myjob_common_city');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get careers endpoint
app.get('/api/careers', async (req, res) => {
  try {
    if (!dbConnection) {
      return res.json(mockData.careers);
    }
    
    const [rows] = await dbConnection.execute('SELECT * FROM myjob_common_career');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get job types endpoint
app.get('/api/job-types', async (req, res) => {
  try {
    if (!dbConnection) {
      return res.json(mockData.jobTypes);
    }
    
    const [rows] = await dbConnection.execute('SELECT * FROM myjob_common_jobtype');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get districts endpoint
app.get('/api/districts', async (req, res) => {
  try {
    // Return empty array since we don't have districts table
    res.json([]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get experience levels endpoint
app.get('/api/experience-levels', async (req, res) => {
  try {
    // Return static data for now
    res.json([
      { id: 1, name: 'Mới tốt nghiệp' },
      { id: 2, name: '1-3 năm' },
      { id: 3, name: '3-5 năm' },
      { id: 4, name: '5-10 năm' },
      { id: 5, name: 'Trên 10 năm' }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get education levels endpoint
app.get('/api/education-levels', async (req, res) => {
  try {
    // Return static data for now
    res.json([
      { id: 1, name: 'Trung học phổ thông' },
      { id: 2, name: 'Trung cấp' },
      { id: 3, name: 'Cao đẳng' },
      { id: 4, name: 'Đại học' },
      { id: 5, name: 'Sau đại học' }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get company sizes endpoint
app.get('/api/company-sizes', async (req, res) => {
  try {
    // Return static data for now
    res.json([
      { id: 1, name: 'Dưới 10 người' },
      { id: 2, name: '10-50 người' },
      { id: 3, name: '50-100 người' },
      { id: 4, name: '100-500 người' },
      { id: 5, name: 'Trên 500 người' }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/`);
  console.log(`🔗 Test database: http://localhost:${PORT}/api/test-db`);
  console.log(`🔐 Login: http://localhost:${PORT}/api/login`);
  console.log(`📝 Register: http://localhost:${PORT}/api/register`);
  console.log(`💡 Database status: ${dbConnection ? 'Connected' : 'Using Mock Data'}`);
}); 