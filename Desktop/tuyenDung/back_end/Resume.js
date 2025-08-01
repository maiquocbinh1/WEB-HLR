const mongoose = require('mongoose');
const slugify = require('slugify');

const resumeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Tiêu đề CV là bắt buộc'],
        trim: true,
        maxlength: [200, 'Tiêu đề CV không được quá 200 ký tự']
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true
    },
    description: {
        type: String
    },
    salaryMin: {
        type: Number,
        default: 0,
        min: [0, 'Mức lương không được âm']
    },
    salaryMax: {
        type: Number,
        default: 0,
        min: [0, 'Mức lương không được âm']
    },
    position: {
        type: Number,
        enum: [1, 2, 3, 4, 5, 6, 7, 8, 9] // Sinh viên, Mới tốt nghiệp, Nhân viên, Trưởng nhóm, Quản lý, Phó GD, GD, Tổng GD
    },
    experience: {
        type: Number,
        enum: [1, 2, 3, 4, 5, 6, 7, 8] // Chưa có, Dưới 1 năm, 1 năm, 2 năm, 3 năm, 4 năm, 5 năm, Trên 5 năm
    },
    academicLevel: {
        type: Number,
        enum: [1, 2, 3, 4, 5, 6] // Trên ĐH, ĐH, CĐ, Trung cấp, THPT, Chứng chỉ
    },
    typeOfWorkplace: {
        type: Number,
        enum: [1, 2, 3] // Văn phòng, Kết hợp, Tại nhà
    },
    jobType: {
        type: Number,
        enum: [1, 2, 3, 4] // Chính thức, Bán thời gian, Thời vụ, Thực tập
    },
    isActive: {
        type: Boolean,
        default: false
    },
    imageUrl: {
        type: String
    },
    fileUrl: {
        type: String
    },
    publicId: {
        type: String
    },
    type: {
        type: String,
        enum: ['WEBSITE', 'UPLOAD'],
        default: 'WEBSITE'
    },
    // References
    city: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'City'
    },
    career: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Career'
    },
    jobSeekerProfile: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'JobSeekerProfile',
        required: [true, 'Hồ sơ người tìm việc là bắt buộc']
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Người sở hữu CV là bắt buộc']
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for education details
resumeSchema.virtual('educationDetails', {
    ref: 'EducationDetail',
    localField: '_id',
    foreignField: 'resume'
});

// Virtual for experience details
resumeSchema.virtual('experienceDetails', {
    ref: 'ExperienceDetail',
    localField: '_id',
    foreignField: 'resume'
});

// Virtual for certificates
resumeSchema.virtual('certificates', {
    ref: 'Certificate',
    localField: '_id',
    foreignField: 'resume'
});

// Virtual for language skills
resumeSchema.virtual('languageSkills', {
    ref: 'LanguageSkill',
    localField: '_id',
    foreignField: 'resume'
});

// Virtual for advanced skills
resumeSchema.virtual('advancedSkills', {
    ref: 'AdvancedSkill',
    localField: '_id',
    foreignField: 'resume'
});

// Virtual for resume views
resumeSchema.virtual('views', {
    ref: 'ResumeViewed',
    localField: '_id',
    foreignField: 'resume'
});

// Virtual for resume saves
resumeSchema.virtual('saves', {
    ref: 'ResumeSaved',
    localField: '_id',
    foreignField: 'resume'
});

// Indexes
resumeSchema.index({ slug: 1 });
resumeSchema.index({ title: 1 });
resumeSchema.index({ isActive: 1 });
resumeSchema.index({ type: 1 });
resumeSchema.index({ user: 1 });
resumeSchema.index({ jobSeekerProfile: 1 });
resumeSchema.index({ career: 1 });
resumeSchema.index({ city: 1 });
resumeSchema.index({ position: 1 });
resumeSchema.index({ experience: 1 });
resumeSchema.index({ academicLevel: 1 });

// Pre-save middleware to generate slug
resumeSchema.pre('save', function (next) {
    if (!this.isModified('title')) return next();

    this.slug = slugify(this.title, {
        lower: true,
        strict: true,
        locale: 'vi'
    });
    next();
});

// Instance method to get view count
resumeSchema.methods.getViewCount = async function () {
    const ResumeViewed = mongoose.model('ResumeViewed');
    const result = await ResumeViewed.aggregate([
        { $match: { resume: this._id } },
        { $group: { _id: null, totalViews: { $sum: '$views' } } }
    ]);
    return result.length > 0 ? result[0].totalViews : 0;
};

// Instance method to get save count
resumeSchema.methods.getSaveCount = async function () {
    const ResumeSaved = mongoose.model('ResumeSaved');
    return await ResumeSaved.countDocuments({ resume: this._id });
};

// Static method to find active resumes
resumeSchema.statics.findActive = function () {
    return this.find({ isActive: true });
};

// Static method to find resumes by career
resumeSchema.statics.findByCareer = function (careerId) {
    return this.find({ career: careerId, isActive: true });
};

// Static method to find resumes by city
resumeSchema.statics.findByCity = function (cityId) {
    return this.find({ city: cityId, isActive: true });
};

module.exports = mongoose.model('Resume', resumeSchema);