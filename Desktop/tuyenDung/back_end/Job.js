const mongoose = require('mongoose');
const slugify = require('slugify');

const jobSchema = new mongoose.Schema({
    jobName: {
        type: String,
        required: [true, 'Tên công việc là bắt buộc'],
        trim: true,
        maxlength: [255, 'Tên công việc không được quá 255 ký tự']
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true
    },
    deadline: {
        type: Date,
        required: [true, 'Hạn nộp hồ sơ là bắt buộc']
    },
    quantity: {
        type: Number,
        required: [true, 'Số lượng tuyển dụng là bắt buộc'],
        min: [1, 'Số lượng phải lớn hơn 0']
    },
    genderRequired: {
        type: String,
        enum: ['M', 'F', 'O'],
        default: null
    },
    jobDescription: {
        type: String,
        required: [true, 'Mô tả công việc là bắt buộc']
    },
    jobRequirement: {
        type: String
    },
    benefitsEnjoyed: {
        type: String
    },
    position: {
        type: Number,
        required: [true, 'Vị trí công việc là bắt buộc'],
        enum: [1, 2, 3, 4, 5, 6, 7, 8, 9] // Sinh viên, Mới tốt nghiệp, Nhân viên, Trưởng nhóm, Quản lý, Phó GD, GD, Tổng GD
    },
    typeOfWorkplace: {
        type: Number,
        required: [true, 'Hình thức làm việc là bắt buộc'],
        enum: [1, 2, 3] // Văn phòng, Kết hợp, Tại nhà
    },
    experience: {
        type: Number,
        required: [true, 'Kinh nghiệm là bắt buộc'],
        enum: [1, 2, 3, 4, 5, 6, 7, 8] // Chưa có, Dưới 1 năm, 1 năm, 2 năm, 3 năm, 4 năm, 5 năm, Trên 5 năm
    },
    academicLevel: {
        type: Number,
        required: [true, 'Trình độ học vấn là bắt buộc'],
        enum: [1, 2, 3, 4, 5, 6] // Trên ĐH, ĐH, CĐ, Trung cấp, THPT, Chứng chỉ
    },
    jobType: {
        type: Number,
        required: [true, 'Loại công việc là bắt buộc'],
        enum: [1, 2, 3, 4] // Chính thức, Bán thời gian, Thời vụ, Thực tập
    },
    salaryMin: {
        type: Number,
        required: [true, 'Mức lương tối thiểu là bắt buộc'],
        min: [0, 'Mức lương không được âm']
    },
    salaryMax: {
        type: Number,
        required: [true, 'Mức lương tối đa là bắt buộc'],
        min: [0, 'Mức lương không được âm']
    },
    isHot: {
        type: Boolean,
        default: false
    },
    isUrgent: {
        type: Boolean,
        default: false
    },
    status: {
        type: Number,
        enum: [1, 2, 3], // Chờ duyệt, Không duyệt, Đã duyệt
        default: 1
    },
    contactPersonName: {
        type: String,
        required: [true, 'Tên người liên hệ là bắt buộc'],
        maxlength: [100, 'Tên người liên hệ không được quá 100 ký tự']
    },
    contactPersonPhone: {
        type: String,
        required: [true, 'Số điện thoại liên hệ là bắt buộc'],
        maxlength: [15, 'Số điện thoại không được quá 15 ký tự']
    },
    contactPersonEmail: {
        type: String,
        required: [true, 'Email liên hệ là bắt buộc'],
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email không hợp lệ']
    },
    views: {
        type: Number,
        default: 0
    },
    shares: {
        type: Number,
        default: 0
    },
    // References
    career: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Career',
        required: [true, 'Ngành nghề là bắt buộc']
    },
    location: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Location',
        required: [true, 'Địa điểm là bắt buộc']
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Người đăng tin là bắt buộc']
    },
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: [true, 'Công ty là bắt buộc']
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for saved jobs
jobSchema.virtual('savedBy', {
    ref: 'User',
    localField: '_id',
    foreignField: 'savedJobs'
});

// Virtual for applications
jobSchema.virtual('applications', {
    ref: 'JobApplication',
    localField: '_id',
    foreignField: 'job'
});

// Indexes
jobSchema.index({ slug: 1 });
jobSchema.index({ status: 1 });
jobSchema.index({ isHot: 1 });
jobSchema.index({ isUrgent: 1 });
jobSchema.index({ deadline: 1 });
jobSchema.index({ career: 1 });
jobSchema.index({ location: 1 });
jobSchema.index({ company: 1 });
jobSchema.index({ user: 1 });
jobSchema.index({ salaryMin: 1, salaryMax: 1 });

// Pre-save middleware to generate slug
jobSchema.pre('save', function (next) {
    if (!this.isModified('jobName')) return next();

    this.slug = slugify(this.jobName, {
        lower: true,
        strict: true,
        locale: 'vi'
    });
    next();
});

// Instance method to increment views
jobSchema.methods.incrementViews = function () {
    this.views += 1;
    return this.save();
};

// Instance method to increment shares
jobSchema.methods.incrementShares = function () {
    this.shares += 1;
    return this.save();
};

// Static method to find active jobs
jobSchema.statics.findActive = function () {
    return this.find({ status: 3, deadline: { $gte: new Date() } });
};

// Static method to find hot jobs
jobSchema.statics.findHot = function () {
    return this.find({ status: 3, isHot: true, deadline: { $gte: new Date() } });
};

// Static method to find urgent jobs
jobSchema.statics.findUrgent = function () {
    return this.find({ status: 3, isUrgent: true, deadline: { $gte: new Date() } });
};

module.exports = mongoose.model('Job', jobSchema);