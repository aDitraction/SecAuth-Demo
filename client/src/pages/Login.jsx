import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { otpService, mfaService, recoveryService } from '../services/authService';
import Navbar from '../components/Layout/Navbar';
import OtpInput from '../components/UI/OtpInput';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import toast from 'react-hot-toast';
import {
  HiShieldCheck, HiMail, HiLockClosed, HiDeviceMobile,
  HiFingerPrint, HiKey, HiArrowLeft
} from 'react-icons/hi';

const Login = () => {
  const { login, completeLogin } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState('credentials'); // credentials | mfa-select | mfa-verify
  const [mfaMethod, setMfaMethod] = useState(null); // totp | email_otp | sms_otp | recovery
  const [mfaToken, setMfaToken] = useState('');
  const [mfaMethods, setMfaMethods] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(email, password);
      if (data.requiresMfa) {
        setMfaToken(data.mfaToken);
        setMfaMethods(data.mfaMethods);
        setStep('mfa-select');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectMethod = async (method) => {
    setMfaMethod(method);
    setError('');

    if (method === 'email_otp') {
      try {
        await otpService.sendEmailOtp({ email, mfaToken });
        toast.success('OTP sent to your email. Check the server console.');
      } catch (err) {
        toast.error('Failed to send OTP.');
      }
    } else if (method === 'sms_otp') {
      try {
        await otpService.sendPhoneOtp({ mfaToken });
        toast.success('OTP sent to your phone. Check the server console.');
      } catch (err) {
        toast.error('Failed to send OTP.');
      }
    }

    setStep('mfa-verify');
  };

  const handleVerifyTotp = async (code) => {
    setLoading(true);
    setError('');
    try {
      const res = await mfaService.validate({ mfaToken, token: code });
      completeLogin(res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid code.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmailOtp = async (code) => {
    setLoading(true);
    setError('');
    try {
      const res = await otpService.verifyEmailOtp({ email, otp: code, mfaToken });
      completeLogin(res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySmsOtp = async (code) => {
    setLoading(true);
    setError('');
    try {
      const res = await otpService.verifyPhoneOtp({ phoneNumber: '', otp: code, mfaToken });
      completeLogin(res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyRecovery = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await recoveryService.verify({ mfaToken, code: recoveryCode });
      completeLogin(res.data);
      toast.success(`Recovery code accepted. ${res.data.remainingCodes} codes remaining.`);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid recovery code.');
    } finally {
      setLoading(false);
    }
  };

  const methodIcons = {
    totp: HiFingerPrint,
    email_otp: HiMail,
    sms_otp: HiDeviceMobile,
    recovery: HiKey,
  };

  const methodLabels = {
    totp: 'Authenticator App',
    email_otp: 'Email OTP',
    sms_otp: 'SMS OTP',
    recovery: 'Recovery Code',
  };

  const methodColors = {
    totp: 'from-orange-500 to-amber-500',
    email_otp: 'from-purple-500 to-pink-500',
    sms_otp: 'from-emerald-500 to-teal-500',
    recovery: 'from-red-500 to-rose-500',
  };

  return (
    <div className="min-h-screen bg-surface-950 mesh-bg flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 pt-20 pb-10">
        <div className="w-full max-w-md">
          {/* Step 1: Credentials */}
          {step === 'credentials' && (
            <div className="glass-card p-8 animate-slide-up">
              <div className="text-center mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl
                              flex items-center justify-center mx-auto mb-4">
                  <HiLockClosed className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
                <p className="text-surface-400 text-sm mt-1">Sign in to your account</p>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-6 text-center">
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-surface-300 mb-2">Email</label>
                  <input
                    type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com" required className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-300 mb-2">Password</label>
                  <input
                    type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••" required className="input-field"
                  />
                </div>
                <div className="flex justify-end">
                  <Link to="/forgot-password" className="text-sm text-primary-400 hover:text-primary-300">
                    Forgot password?
                  </Link>
                </div>
                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? <LoadingSpinner size="sm" /> : 'Sign In'}
                </button>
              </form>

              <p className="text-center text-sm text-surface-400 mt-6">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium">
                  Create one
                </Link>
              </p>
            </div>
          )}

          {/* Step 2: MFA Method Selection */}
          {step === 'mfa-select' && (
            <div className="glass-card p-8 animate-slide-up">
              <div className="text-center mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl
                              flex items-center justify-center mx-auto mb-4">
                  <HiShieldCheck className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white">Two-Factor Authentication</h1>
                <p className="text-surface-400 text-sm mt-1">Choose a verification method</p>
              </div>

              <div className="space-y-3">
                {mfaMethods.map((method) => {
                  const Icon = methodIcons[method];
                  return (
                    <button key={method} onClick={() => handleSelectMethod(method)}
                      className="w-full flex items-center gap-4 p-4 glass-card-hover cursor-pointer text-left">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${methodColors[method]}
                                    flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{methodLabels[method]}</p>
                        <p className="text-xs text-surface-400">
                          {method === 'totp' && 'Use your authenticator app'}
                          {method === 'email_otp' && 'Receive a code via email'}
                          {method === 'sms_otp' && 'Receive a code via SMS'}
                          {method === 'recovery' && 'Use a backup recovery code'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button onClick={() => { setStep('credentials'); setError(''); }}
                className="btn-secondary mt-4 flex items-center justify-center gap-2">
                <HiArrowLeft className="w-4 h-4" /> Back to Login
              </button>
            </div>
          )}

          {/* Step 3: MFA Verification */}
          {step === 'mfa-verify' && (
            <div className="glass-card p-8 animate-slide-up">
              <div className="text-center mb-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${methodColors[mfaMethod]}
                              flex items-center justify-center mx-auto mb-4`}>
                  {(() => { const Icon = methodIcons[mfaMethod]; return <Icon className="w-7 h-7 text-white" />; })()}
                </div>
                <h1 className="text-2xl font-bold text-white">Enter Verification Code</h1>
                <p className="text-surface-400 text-sm mt-1">
                  {mfaMethod === 'totp' && 'Enter the code from your authenticator app'}
                  {mfaMethod === 'email_otp' && 'Enter the code sent to your email'}
                  {mfaMethod === 'sms_otp' && 'Enter the code sent to your phone'}
                  {mfaMethod === 'recovery' && 'Enter one of your recovery codes'}
                </p>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-6 text-center">
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              )}

              {mfaMethod !== 'recovery' ? (
                <div className="mb-6">
                  <OtpInput
                    length={6}
                    disabled={loading}
                    onComplete={(code) => {
                      if (mfaMethod === 'totp') handleVerifyTotp(code);
                      else if (mfaMethod === 'email_otp') handleVerifyEmailOtp(code);
                      else if (mfaMethod === 'sms_otp') handleVerifySmsOtp(code);
                    }}
                  />
                  {loading && (
                    <div className="mt-4 flex justify-center">
                      <LoadingSpinner size="sm" text="Verifying..." />
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleVerifyRecovery} className="space-y-4">
                  <input
                    type="text" value={recoveryCode}
                    onChange={(e) => setRecoveryCode(e.target.value.toUpperCase())}
                    placeholder="XXXX-XXXX" className="input-field text-center font-mono text-lg tracking-widest"
                    maxLength={9}
                  />
                  <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? <LoadingSpinner size="sm" /> : 'Verify Recovery Code'}
                  </button>
                </form>
              )}

              <button onClick={() => { setStep('mfa-select'); setError(''); setMfaMethod(null); }}
                className="btn-secondary mt-4 flex items-center justify-center gap-2">
                <HiArrowLeft className="w-4 h-4" /> Try Another Method
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
