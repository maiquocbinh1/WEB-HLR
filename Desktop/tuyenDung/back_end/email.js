const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
    return nodemailer.createTransporter({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

// Send email
const sendEmail = async (options) => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: options.email,
            subject: options.subject,
            text: options.message,
            html: options.html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: %s', info.messageId);

        return {
            success: true,
            messageId: info.messageId
        };
    } catch (error) {
        console.error('Error sending email:', error);
        throw new Error('Không thể gửi email');
    }
};

// Send welcome email
const sendWelcomeEmail = async (user) => {
    const subject = 'Chào mừng bạn đến với MyJob!';
    const message = `
        Xin chào ${user.fullName}!
        
        Cảm ơn bạn đã đăng ký tài khoản tại MyJob.
        
        Chúng tôi rất vui mừng được chào đón bạn và hy vọng sẽ giúp bạn tìm được công việc phù hợp.
        
        Trân trọng,
        Đội ngũ MyJob
    `;

    return await sendEmail({
        email: user.email,
        subject,
        message
    });
};

// Send password reset email
const sendPasswordResetEmail = async (user, resetUrl) => {
    const subject = 'Đặt lại mật khẩu - MyJob';
    const message = `
        Xin chào ${user.fullName}!
        
        Bạn đã yêu cầu đặt lại mật khẩu cho tài khoản MyJob của mình.
        
        Vui lòng click vào link sau để đặt lại mật khẩu:
        ${resetUrl}
        
        Link này sẽ hết hạn sau 10 phút.
        
        Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.
        
        Trân trọng,
        Đội ngũ MyJob
    `;

    return await sendEmail({
        email: user.email,
        subject,
        message
    });
};

// Send email verification
const sendEmailVerification = async (user, verificationUrl) => {
    const subject = 'Xác thực email - MyJob';
    const message = `
        Xin chào ${user.fullName}!
        
        Cảm ơn bạn đã đăng ký tài khoản tại MyJob.
        
        Vui lòng click vào link sau để xác thực email của bạn:
        ${verificationUrl}
        
        Link này sẽ hết hạn sau 24 giờ.
        
        Trân trọng,
        Đội ngũ MyJob
    `;

    return await sendEmail({
        email: user.email,
        subject,
        message
    });
};

// Send job application notification
const sendJobApplicationNotification = async (user, job, company) => {
    const subject = 'Đơn ứng tuyển đã được gửi - MyJob';
    const message = `
        Xin chào ${user.fullName}!
        
        Đơn ứng tuyển của bạn cho vị trí "${job.jobName}" tại ${company.companyName} đã được gửi thành công.
        
        Chúng tôi sẽ thông báo cho bạn khi có cập nhật về đơn ứng tuyển.
        
        Trân trọng,
        Đội ngũ MyJob
    `;

    return await sendEmail({
        email: user.email,
        subject,
        message
    });
};

// Send job application status update
const sendJobApplicationStatusUpdate = async (user, job, company, status) => {
    const statusText = {
        1: 'Chờ xác nhận',
        2: 'Đã liên hệ',
        3: 'Đã test',
        4: 'Đã phỏng vấn',
        5: 'Trúng tuyển',
        6: 'Không trúng tuyển'
    };

    const subject = `Cập nhật trạng thái đơn ứng tuyển - MyJob`;
    const message = `
        Xin chào ${user.fullName}!
        
        Đơn ứng tuyển của bạn cho vị trí "${job.jobName}" tại ${company.companyName} đã được cập nhật trạng thái: ${statusText[status]}.
        
        Trân trọng,
        Đội ngũ MyJob
    `;

    return await sendEmail({
        email: user.email,
        subject,
        message
    });
};

module.exports = {
    sendEmail,
    sendWelcomeEmail,
    sendPasswordResetEmail,
    sendEmailVerification,
    sendJobApplicationNotification,
    sendJobApplicationStatusUpdate
};