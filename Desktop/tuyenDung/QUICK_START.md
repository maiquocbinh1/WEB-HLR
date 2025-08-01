# 🚀 Quick Start Guide - MyJob App

Hướng dẫn nhanh để chạy ứng dụng MyJob với Django API + React Frontend.

## ⚡ Chạy nhanh trong 5 phút

### 1. **Khởi động XAMPP**
- Mở XAMPP Control Panel
- Start **Apache** và **MySQL**
- Đảm bảo cả hai hiển thị màu xanh ✅

### 2. **Import Database**
- Mở: `http://localhost/phpmyadmin`
- Tạo database: `myjob_db`
- Import file: `myjob_db_small.sql`

### 3. **Chạy Django API**
```bash
cd myjob_api-main/myjob_api-main/myjob_api-main
pip install -r requirements.txt
python manage.py runserver
```
→ API sẽ chạy tại: `http://localhost:8000`

### 4. **Chạy React Frontend**
```bash
cd FE/my-job-web-app-main/my-job-web-app-main
npm install
npm start
```
→ Frontend sẽ chạy tại: `http://localhost:3000`

### 5. **Hoặc sử dụng script tự động**
```bash
start-app.bat
```

## 🌐 Truy cập ứng dụng

- **Frontend**: http://localhost:3000
- **Django API**: http://localhost:8000
- **Admin Panel**: http://localhost:8000/admin
- **API Docs**: http://localhost:8000/swagger/

## 👤 Tài khoản mẫu

- **Admin**: `admin@myjob.com` / `admin`
- **Job Seeker**: `jobseeker1@email.com` / `jobseeker1`
- **Employer**: `employer1@company.com` / `employer1`

## 📊 Dữ liệu mẫu

- 2 công ty (TechCorp Vietnam, Digital Solutions)
- 2 job posts (Frontend Developer, Backend Developer)
- 2 resumes (Frontend Developer Resume, Backend Developer Resume)

## 🔧 Nếu gặp lỗi

### **Lỗi import database:**
- Sử dụng file `myjob_db_small.sql` (nhỏ gọn)
- Hoặc import qua command line: `mysql -u root -p myjob_db < myjob_db_small.sql`

### **Lỗi Django:**
- Kiểm tra Python và pip đã cài đặt
- Chạy: `python manage.py migrate`

### **Lỗi React:**
- Kiểm tra Node.js đã cài đặt
- Chạy: `npm install`

### **Lỗi kết nối:**
- Đảm bảo XAMPP đang chạy
- Kiểm tra ports 8000 và 3000 không bị chiếm

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra logs trong console
2. Xem Django debug page
3. Kiểm tra browser console
4. Đọc file `SETUP_GUIDE.md` để biết chi tiết 