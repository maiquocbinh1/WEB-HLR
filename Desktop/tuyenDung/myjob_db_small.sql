-- MyJob Database - Small Version for Django API
-- Created for easy import with sample data

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- Create database
CREATE DATABASE IF NOT EXISTS `myjob_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `myjob_db`;

-- Table structure for authentication_user
CREATE TABLE `myjob_authentication_user` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `password` varchar(128) NOT NULL,
  `last_login` datetime(6) DEFAULT NULL,
  `is_superuser` tinyint(1) NOT NULL,
  `username` varchar(150) NOT NULL,
  `first_name` varchar(150) NOT NULL,
  `last_name` varchar(150) NOT NULL,
  `email` varchar(254) NOT NULL,
  `is_staff` tinyint(1) NOT NULL,
  `is_active` tinyint(1) NOT NULL,
  `date_joined` datetime(6) NOT NULL,
  `updated_at` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample users
INSERT INTO `myjob_authentication_user` VALUES
(1, 'pbkdf2_sha256$390000$test123$hashedpassword123', NULL, 1, 'admin', 'Admin', 'User', 'admin@myjob.com', 1, 1, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000'),
(2, 'pbkdf2_sha256$390000$test456$hashedpassword456', NULL, 0, 'jobseeker1', 'Nguyen', 'Van A', 'jobseeker1@email.com', 0, 1, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000'),
(3, 'pbkdf2_sha256$390000$test789$hashedpassword789', NULL, 0, 'employer1', 'Tran', 'Thi B', 'employer1@company.com', 0, 1, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000');

-- Table structure for company
CREATE TABLE `myjob_info_company` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` longtext,
  `logo` varchar(100) DEFAULT NULL,
  `cover_image` varchar(100) DEFAULT NULL,
  `website` varchar(200) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(254) DEFAULT NULL,
  `address` varchar(500) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `district` varchar(100) DEFAULT NULL,
  `size` varchar(50) DEFAULT NULL,
  `industry` varchar(100) DEFAULT NULL,
  `founded_year` int(11) DEFAULT NULL,
  `owner_id` int(11) NOT NULL,
  `created_at` datetime(6) NOT NULL,
  `updated_at` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `myjob_info_company_owner_id_fkey` (`owner_id`),
  CONSTRAINT `myjob_info_company_owner_id_fkey` FOREIGN KEY (`owner_id`) REFERENCES `myjob_authentication_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample companies
INSERT INTO `myjob_info_company` VALUES
(1, 'TechCorp Vietnam', 'Công ty công nghệ hàng đầu Việt Nam', 'logo1.png', 'cover1.jpg', 'https://techcorp.vn', '0123456789', 'contact@techcorp.vn', '123 Đường ABC, Quận 1', 'TP.HCM', 'Quận 1', '100-500', 'Công nghệ', 2015, 3, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000'),
(2, 'Digital Solutions', 'Giải pháp số cho doanh nghiệp', 'logo2.png', 'cover2.jpg', 'https://digitalsolutions.com', '0987654321', 'info@digitalsolutions.com', '456 Đường XYZ, Quận 3', 'TP.HCM', 'Quận 3', '50-100', 'Công nghệ', 2018, 3, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000');

-- Table structure for job_post
CREATE TABLE `myjob_job_job_post` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` longtext NOT NULL,
  `requirements` longtext,
  `benefits` longtext,
  `salary_min` decimal(10,2) DEFAULT NULL,
  `salary_max` decimal(10,2) DEFAULT NULL,
  `salary_currency` varchar(10) DEFAULT 'VND',
  `location_city` varchar(100) DEFAULT NULL,
  `location_district` varchar(100) DEFAULT NULL,
  `location_address` varchar(500) DEFAULT NULL,
  `job_type` varchar(50) DEFAULT NULL,
  `experience_level` varchar(50) DEFAULT NULL,
  `education_level` varchar(50) DEFAULT NULL,
  `career` varchar(100) DEFAULT NULL,
  `skills` json DEFAULT NULL,
  `company_id` int(11) NOT NULL,
  `employer_id` int(11) NOT NULL,
  `status` varchar(20) DEFAULT 'active',
  `views` int(11) DEFAULT 0,
  `created_at` datetime(6) NOT NULL,
  `updated_at` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `myjob_job_job_post_company_id_fkey` (`company_id`),
  KEY `myjob_job_job_post_employer_id_fkey` (`employer_id`),
  CONSTRAINT `myjob_job_job_post_company_id_fkey` FOREIGN KEY (`company_id`) REFERENCES `myjob_info_company` (`id`),
  CONSTRAINT `myjob_job_job_post_employer_id_fkey` FOREIGN KEY (`employer_id`) REFERENCES `myjob_authentication_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample job posts
INSERT INTO `myjob_job_job_post` VALUES
(1, 'Frontend Developer', 'Tuyển dụng Frontend Developer có kinh nghiệm React, Vue.js', 'Kinh nghiệm 2+ năm, biết React/Vue.js', 'Lương cao, môi trường trẻ trung', 15000000.00, 25000000.00, 'VND', 'TP.HCM', 'Quận 1', '123 Đường ABC', 'Full-time', '2-5 năm', 'Đại học', 'Lập trình', '["React", "JavaScript", "HTML", "CSS"]', 1, 3, 'active', 50, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000'),
(2, 'Backend Developer', 'Tuyển dụng Backend Developer Python/Django', 'Kinh nghiệm Python, Django, MySQL', 'Lương cạnh tranh, thưởng dự án', 20000000.00, 35000000.00, 'VND', 'TP.HCM', 'Quận 3', '456 Đường XYZ', 'Full-time', '3-7 năm', 'Đại học', 'Lập trình', '["Python", "Django", "MySQL", "REST API"]', 2, 3, 'active', 30, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000');

-- Table structure for resume
CREATE TABLE `myjob_info_resume` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `summary` longtext,
  `skills` json DEFAULT NULL,
  `languages` json DEFAULT NULL,
  `certificates` json DEFAULT NULL,
  `cv_file` varchar(100) DEFAULT NULL,
  `job_seeker_id` int(11) NOT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `views` int(11) DEFAULT 0,
  `created_at` datetime(6) NOT NULL,
  `updated_at` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `myjob_info_resume_job_seeker_id_fkey` (`job_seeker_id`),
  CONSTRAINT `myjob_info_resume_job_seeker_id_fkey` FOREIGN KEY (`job_seeker_id`) REFERENCES `myjob_authentication_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample resumes
INSERT INTO `myjob_info_resume` VALUES
(1, 'Frontend Developer Resume', 'Kinh nghiệm 3 năm phát triển Frontend với React, Vue.js', '["React", "Vue.js", "JavaScript", "HTML", "CSS", "TypeScript"]', '["Tiếng Việt", "Tiếng Anh"]', '["AWS Certified", "React Certification"]', 'cv1.pdf', 2, 1, 25, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000'),
(2, 'Backend Developer Resume', 'Chuyên viên Backend với 4 năm kinh nghiệm Python/Django', '["Python", "Django", "MySQL", "PostgreSQL", "REST API", "Docker"]', '["Tiếng Việt", "Tiếng Anh"]', '["Python Certification", "Django Expert"]', 'cv2.pdf', 2, 1, 15, '2024-01-01 00:00:00.000000', '2024-01-01 00:00:00.000000');

-- Table structure for common data
CREATE TABLE `myjob_common_city` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `code` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `myjob_common_city` VALUES
(1, 'TP.HCM', 'HCM'),
(2, 'Hà Nội', 'HN'),
(3, 'Đà Nẵng', 'DN'),
(4, 'Cần Thơ', 'CT');

CREATE TABLE `myjob_common_career` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `description` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `myjob_common_career` VALUES
(1, 'Lập trình', 'Phát triển phần mềm và ứng dụng'),
(2, 'Marketing', 'Tiếp thị và quảng cáo'),
(3, 'Kế toán', 'Kế toán và tài chính'),
(4, 'Nhân sự', 'Quản lý nhân sự'),
(5, 'Thiết kế', 'Thiết kế đồ họa và UI/UX');

CREATE TABLE `myjob_common_jobtype` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `myjob_common_jobtype` VALUES
(1, 'Full-time'),
(2, 'Part-time'),
(3, 'Freelance'),
(4, 'Internship'),
(5, 'Contract');

-- Table structure for company followers
CREATE TABLE `myjob_info_company_followed` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `company_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `created_at` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `myjob_info_company_followed_company_id_user_id_unique` (`company_id`, `user_id`),
  KEY `myjob_info_company_followed_user_id_fkey` (`user_id`),
  CONSTRAINT `myjob_info_company_followed_company_id_fkey` FOREIGN KEY (`company_id`) REFERENCES `myjob_info_company` (`id`),
  CONSTRAINT `myjob_info_company_followed_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `myjob_authentication_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample company followers
INSERT INTO `myjob_info_company_followed` VALUES
(1, 1, 2, '2024-01-01 00:00:00.000000');

-- Table structure for saved resumes
CREATE TABLE `myjob_info_resume_saved` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `resume_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `created_at` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `myjob_info_resume_saved_resume_id_user_id_unique` (`resume_id`, `user_id`),
  KEY `myjob_info_resume_saved_user_id_fkey` (`user_id`),
  CONSTRAINT `myjob_info_resume_saved_resume_id_fkey` FOREIGN KEY (`resume_id`) REFERENCES `myjob_info_resume` (`id`),
  CONSTRAINT `myjob_info_resume_saved_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `myjob_authentication_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample saved resumes
INSERT INTO `myjob_info_resume_saved` VALUES
(1, 1, 3, '2024-01-01 00:00:00.000000');

COMMIT; 