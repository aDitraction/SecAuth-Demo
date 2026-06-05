const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const loginHistorySchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  method: { type: String, enum: ['password', 'email_otp', 'sms_otp', 'totp', 'recovery'] },
  ipAddress: { type: String, default: 'unknown' },
  userAgent: { type: String, default: 'unknown' },
  success: { type: Boolean, default: true },
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: 2,
    maxlength: 50,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
  },
  passwordHash: {
    type: String,
    required: [true, 'Password is required'],
  },
  phoneNumber: {
    type: String,
    trim: true,
    default: '',
  },
  isEmailOtpEnabled: {
    type: Boolean,
    default: false,
  },
  isSmsOtpEnabled: {
    type: Boolean,
    default: false,
  },
  isMfaEnabled: {
    type: Boolean,
    default: false,
  },
  totpSecret: {
    type: String,
    default: '',
  },
  recoveryCodes: {
    type: [String],
    default: [],
  },
  usedRecoveryCodes: {
    type: [String],
    default: [],
  },
  lastLogin: {
    type: Date,
    default: null,
  },
  loginHistory: {
    type: [loginHistorySchema],
    default: [],
  },
  securityScore: {
    type: Number,
    default: 20,
  },
}, {
  timestamps: true,
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) return next();
  try {
    const salt = await bcrypt.genSalt(12);
    this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

// Calculate security score
userSchema.methods.calculateSecurityScore = function () {
  let score = 20; // Base score for having an account with password
  if (this.isEmailOtpEnabled) score += 20;
  if (this.isSmsOtpEnabled) score += 20;
  if (this.isMfaEnabled) score += 25;
  if (this.recoveryCodes.length > 0) score += 15;
  this.securityScore = Math.min(score, 100);
  return this.securityScore;
};

// Return safe user object (no sensitive fields)
userSchema.methods.toSafeObject = function () {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    phoneNumber: this.phoneNumber,
    isEmailOtpEnabled: this.isEmailOtpEnabled,
    isSmsOtpEnabled: this.isSmsOtpEnabled,
    isMfaEnabled: this.isMfaEnabled,
    hasTotpSecret: !!this.totpSecret,
    hasRecoveryCodes: this.recoveryCodes.length > 0,
    recoveryCodesCount: this.recoveryCodes.length,
    usedRecoveryCodesCount: this.usedRecoveryCodes.length,
    securityScore: this.securityScore,
    lastLogin: this.lastLogin,
    loginHistory: this.loginHistory.slice(-10),
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

module.exports = mongoose.model('User', userSchema);
