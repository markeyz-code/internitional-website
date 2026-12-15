import { GATEWAY_ENDPOINT, GATEWAY_ENDPOINT_WITH_AUTH } from '../axios.config';

export const authApi = {
  /** Register a new intern – sends verificationFileUrl (DO Spaces key) */
  register(data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    verificationFileUrl: string;
    country?: string;
    phoneNumber?: string;
    professionalBackground?: string;
    verificationDocumentType?: string;
    planId?: string;
  }) {
    return GATEWAY_ENDPOINT.post('/auth/register', data);
  },

  /** Register a mentor application. */
  registerMentor(data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    areaOfInterest: string;
    professionalTitle?: string;
    organization?: string;
    yearsExperience?: string | number;
    linkedin?: string;
    bio?: string;
    country?: string;
    phoneNumber?: string;
    verificationFileUrl: string;
    verificationDocumentType?: string;
    application?: 'universe' | 'interntional';
  }) {
    return GATEWAY_ENDPOINT.post('/auth/mentor-register', data);
  },

  /** Login – validates credentials, triggers OTP */
  login(data: { email: string; password: string; source?: string; deviceToken?: string }) {
    return GATEWAY_ENDPOINT.post('/auth/login', data);
  },

  /** Verify Login OTP – returns { access_token, user } */
  verifyLoginOtp(data: { email: string; otp: string; rememberDevice?: boolean }) {
    return GATEWAY_ENDPOINT.post('/auth/login/verify-otp', data);
  },

  /** Revoke a remembered device token */
  revokeDevice(data: { deviceToken: string }) {
    return GATEWAY_ENDPOINT.post('/auth/login/revoke-device', data);
  },

  /** Resend Login OTP */
  resendLoginOtp(data: { email: string; source?: string }) {
    return GATEWAY_ENDPOINT.post('/auth/login/resend-otp', data);
  },

  /** Setup Password after approval */
  setupPassword(data: { token: string; password: string }) {
    return GATEWAY_ENDPOINT.post('/auth/setup-password', data);
  },

  /** Get the current logged-in user's profile */
  me() {
    return GATEWAY_ENDPOINT_WITH_AUTH.get('/auth/me');
  },

  /** Send OTP for email verification */
  sendOtp(data: { email: string; firstName: string; source?: string }) {
    return GATEWAY_ENDPOINT.post('/auth/send-otp', data);
  },

  /** Verify OTP */
  verifyOtp(data: { email: string; otp: string }) {
    return GATEWAY_ENDPOINT.post('/auth/verify-otp', data);
  },

  /** Forgot Password */
  forgotPassword(data: { email: string; source?: string }) {
    return GATEWAY_ENDPOINT.post('/auth/forgot-password', data);
  },

  /** Reset Password */
  resetPassword(data: { token: string; password: string }) {
    return GATEWAY_ENDPOINT.post('/auth/reset-password', data);
  },
};
