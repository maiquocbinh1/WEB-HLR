# MyJob App Setup Guide

Hướng dẫn cài đặt và chạy ứng dụng MyJob với Django API backend và React frontend.

## 📋 Yêu cầu hệ thống

- **XAMPP** (Apache + MySQL)
- **Python 3.8+** và pip
- **Node.js 16+** và npm
- **Git**

## 🚀 Cài đặt nhanh

### 1. **Khởi động XAMPP**
- Mở XAMPP Control Panel
- Start **Apache** và **MySQL** services
- Đảm bảo cả hai hiển thị màu xanh

### 2. **Import Database**
- Mở `http://localhost/phpmyadmin`
- Tạo database `myjob_db`
- Import file `myjob_db_small.sql`

### 3. **Setup Django API**
```bash
cd myjob_api-main/myjob_api-main/myjob_api-main
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 4. **Setup React Frontend**
```bash
cd FE/my-job-web-app-main/my-job-web-app-main
npm install
npm start
```

## 📁 Cấu trúc thư mục

```
tuyenDung/
├── myjob_db_small.sql          # Database file
├── myjob_api-main/             # Django API backend
│   └── myjob_api-main/
│       └── myjob_api-main/
│           ├── manage.py
│           ├── requirements.txt
│           ├── data/
│           │   └── myjob_db.sql
│           └── ...
├── FE/                         # React frontend
│   └── my-job-web-app-main/
│       └── my-job-web-app-main/
│           ├── package.json
│           ├── src/
│           │   ├── configs/
│           │   ├── services/
│           │   └── ...
│           └── ...
└── SETUP_GUIDE.md
```

## 🔧 Cấu hình chi tiết

### **Django API Configuration**

1. **Tạo file `.env` trong thư mục Django:**
```env
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CSRF_TRUSTED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000

# Database
DB_NAME=myjob_db
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
DB_PORT=3306
```

2. **Chạy migrations:**
```bash
python manage.py migrate
```

3. **Tạo superuser:**
```bash
python manage.py createsuperuser
```

4. **Khởi động server:**
```bash
python manage.py runserver
```

### **React Frontend Configuration**

1. **Tạo file `.env` trong thư mục React:**
```env
# Backend API URL (Django API)
REACT_APP_BASE_URL=http://localhost:8000

# Authentication
REACT_APP_JWT_SECRET=your_secret_key_here
REACT_APP_JWT_EXPIRE=7d

# Development
NODE_ENV=development
REACT_APP_DEBUG=true
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Khởi động development server:**
```bash
npm start
```

## 🌐 Truy cập ứng dụng

- **Frontend**: `http://localhost:3000`
- **Django API**: `http://localhost:8000`
- **Admin Panel**: `http://localhost:8000/admin`
- **API Documentation**: `http://localhost:8000/swagger/`

## 👤 Tài khoản mẫu

### **Users:**
- **Admin**: `admin@myjob.com` / `admin`
- **Job Seeker**: `jobseeker1@email.com` / `jobseeker1`
- **Employer**: `employer1@company.com` / `employer1`

### **Dữ liệu mẫu:**
- 2 công ty (TechCorp Vietnam, Digital Solutions)
- 2 job posts (Frontend Developer, Backend Developer)
- 2 resumes (Frontend Developer Resume, Backend Developer Resume)

## 🔗 API Endpoints

### **Authentication:**
- `POST /api/auth/token/` - Đăng nhập
- `POST /api/auth/job-seeker/register/` - Đăng ký job seeker
- `POST /api/auth/employer/register/` - Đăng ký employer

### **Jobs:**
- `GET /api/job/web/job-posts/` - Lấy danh sách jobs
- `POST /api/job/web/private-job-posts/` - Tạo job (employer)

### **Companies:**
- `GET /api/info/web/companies/` - Lấy danh sách companies
- `POST /api/info/web/private-companies/` - Tạo company (employer)

### **Resumes:**
- `GET /api/info/web/resumes/` - Lấy danh sách resumes
- `POST /api/info/web/private-resumes/` - Tạo resume (job seeker)

## 🛠️ Troubleshooting

### **Lỗi kết nối database:**
- Kiểm tra MySQL service đã start chưa
- Kiểm tra thông tin database trong Django settings
- Đảm bảo database `myjob_db` đã được tạo

### **Lỗi CORS:**
- Đảm bảo Django CORS settings đã cấu hình đúng
- Kiểm tra `CSRF_TRUSTED_ORIGINS` trong Django settings

### **Lỗi import database:**
- Sử dụng file `myjob_db_small.sql` (nhỏ gọn, dễ import)
- Hoặc import qua command line: `mysql -u root -p myjob_db < myjob_db_small.sql`

### **Lỗi frontend không kết nối API:**
- Kiểm tra `REACT_APP_BASE_URL` trong file `.env`
- Đảm bảo Django API đang chạy trên port 8000
- Kiểm tra console browser để xem lỗi chi tiết

## 📝 Scripts hữu ích

### **Khởi động nhanh:**
```bash
# Terminal 1 - Django API
cd myjob_api-main/myjob_api-main/myjob_api-main
python manage.py runserver

# Terminal 2 - React Frontend
cd FE/my-job-web-app-main/my-job-web-app-main
npm start
```

### **Kiểm tra trạng thái:**
```bash
# Kiểm tra Django API
curl http://localhost:8000/api/common/cities/

# Kiểm tra React Frontend
curl http://localhost:3000
```

## 🚀 Production Deployment

### **Django API:**
- Set `DEBUG=False`
- Configure production database
- Set up static files: `python manage.py collectstatic`
- Use Gunicorn + Nginx

### **React Frontend:**
- Build production: `npm run build`
- Deploy thư mục `build/` lên web server
- Configure environment variables cho production

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra logs trong console
2. Xem Django debug page
3. Kiểm tra browser console
4. Verify API endpoints với Postman/curl 