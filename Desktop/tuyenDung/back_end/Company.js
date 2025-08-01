const mongoose = require('mongoose');
const slugify = require('slugify');

const companySchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: [true, 'Tên công ty là bắt buộc'],
        unique: true,
        trim: true,
        maxlength: [255, 'Tên công ty không được quá 255 ký tự']
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true
    },
    companyImage: {
        type: String,
        default: 'https://res.cloudinary.com/dtnpj540t/image/upload/v1682831706/my-job/images_default/company_image_default.png'
    },
    companyImagePublicId: {
        type: String
    },
    companyCoverImage: {
        type: String,
        default: 'https://res.cloudinary.com/dtnpj540t/image/upload/v1683615297/my-job/images_default/company_cover_image_default.jpg'
    },
    companyCoverImagePublicId: {
        type: String
    },
    facebookUrl: {
        type: String,
        match: [/^https?:\/\/(www\.)?facebook\.com\/.+/, 'URL Facebook không hợp lệ']
    },
    youtubeUrl: {
        type: String,
        match: [/^https?:\/\/(www\.)?youtube\.com\/.+/, 'URL YouTube không hợp lệ']
    },
    linkedinUrl: {
        type: String,
        match: [/^https?:\/\/(www\.)?linkedin\.com\/.+/, 'URL LinkedIn không hợp lệ']
    },
    companyEmail: {
        type: String,
        required: [true, 'Email công ty là bắt buộc'],
        unique: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email không hợp lệ']
    },
    companyPhone: {
        type: String,
        required: [true, 'Số điện thoại công ty là bắt buộc'],
        unique: true,
        maxlength: [15, 'Số điện thoại không được quá 15 ký tự']
    },
    websiteUrl: {
        type: String,
        match: [/^https?:\/\/.+/, 'URL website không hợp lệ']
    },
    taxCode: {
        type: String,
        required: [true, 'Mã số thuế là bắt buộc'],
        unique: true,
        maxlength: [30, 'Mã số thuế không được quá 30 ký tự']
    },
    since: {
        type: Date
    },
    fieldOperation: {
        type: String,
        maxlength: [255, 'Lĩnh vực hoạt động không được quá 255 ký tự']
    },
    description: {
        type: String
    },
    employeeSize: {
        type: Number,
        enum: [1, 2, 3, 4, 5, 6, 7, 8] // 1-9, 10-24, 25-99, 100-499, 500-1000, 1000+, 5000+, 10000+
    },
    // References
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Người quản lý công ty là bắt buộc']
    },
    location: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Location'
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for company images
companySchema.virtual('images', {
    ref: 'CompanyImage',
    localField: '_id',
    foreignField: 'company'
});

// Virtual for company jobs
companySchema.virtual('jobs', {
    ref: 'Job',
    localField: '_id',
    foreignField: 'company'
});

// Virtual for company followers
companySchema.virtual('followers', {
    ref: 'User',
    localField: '_id',
    foreignField: 'followedCompanies'
});

// Indexes
companySchema.index({ slug: 1 });
companySchema.index({ companyName: 1 });
companySchema.index({ companyEmail: 1 });
companySchema.index({ companyPhone: 1 });
companySchema.index({ taxCode: 1 });
companySchema.index({ user: 1 });
companySchema.index({ location: 1 });
companySchema.index({ employeeSize: 1 });

// Pre-save middleware to generate slug
companySchema.pre('save', function (next) {
    if (!this.isModified('companyName')) return next();

    this.slug = slugify(this.companyName, {
        lower: true,
        strict: true,
        locale: 'vi'
    });
    next();
});

// Instance method to get follower count
companySchema.methods.getFollowerCount = async function () {
    const User = mongoose.model('User');
    return await User.countDocuments({ followedCompanies: this._id });
};

// Instance method to get job count
companySchema.methods.getJobCount = async function () {
    const Job = mongoose.model('Job');
    return await Job.countDocuments({ company: this._id, status: 3 });
};

// Static method to find companies by location
companySchema.statics.findByLocation = function (locationId) {
    return this.find({ location: locationId });
};

// Static method to find companies by employee size
companySchema.statics.findByEmployeeSize = function (size) {
    return this.find({ employeeSize: size });
};

module.exports = mongoose.model('Company', companySchema);