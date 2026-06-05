import api from './api';

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
};

export const otpService = {
  sendEmailOtp: (data) => api.post('/otp/send-email', data),
  verifyEmailOtp: (data) => api.post('/otp/verify-email', data),
  sendPhoneOtp: (data) => api.post('/otp/send-phone', data),
  verifyPhoneOtp: (data) => api.post('/otp/verify-phone', data),
};

export const mfaService = {
  setup: () => api.post('/mfa/setup'),
  verify: (data) => api.post('/mfa/verify', data),
  disable: () => api.post('/mfa/disable'),
  validate: (data) => api.post('/mfa/validate', data),
};

export const recoveryService = {
  generate: () => api.post('/recovery/generate'),
  verify: (data) => api.post('/recovery/verify', data),
};

export const userService = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
  getActivity: () => api.get('/user/activity'),
  updateMfaSettings: (data) => api.put('/user/mfa-settings', data),
};
