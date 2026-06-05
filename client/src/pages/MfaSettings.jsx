import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mfaService, recoveryService, userService } from '../services/authService';
import OtpInput from '../components/UI/OtpInput';
import SecurityScore from '../components/UI/SecurityScore';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import toast from 'react-hot-toast';
import {
  HiShieldCheck, HiMail, HiDeviceMobile, HiFingerPrint,
  HiKey, HiDownload, HiCheckCircle, HiXCircle, HiRefresh
} from 'react-icons/hi';

const MfaSettings = () => {
  const { user, refreshUser } = useAuth();

  // TOTP state
  const [totpSetup, setTotpSetup] = useState(null); // { qrCode, secret }
  const [totpStep, setTotpStep] = useState('idle'); // idle | setup | verify
  const [totpLoading, setTotpLoading] = useState(false);

  // Recovery codes state
  const [recoveryCodes, setRecoveryCodes] = useState(null);
  const [recoveryLoading, setRecoveryLoading] = useState(false);

  // Toggle states
  const [toggleLoading, setToggleLoading] = useState('');

  // --- Email OTP Toggle ---
  const handleToggleEmailOtp = async () => {
    setToggleLoading('email');
    try {
      await userService.updateMfaSettings({ isEmailOtpEnabled: !user.isEmailOtpEnabled });
      await refreshUser();
      toast.success(user.isEmailOtpEnabled ? 'Email OTP disabled' : 'Email OTP enabled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally {
      setToggleLoading('');
    }
  };

  // --- SMS OTP Toggle ---
  const handleToggleSmsOtp = async () => {
    if (!user.isSmsOtpEnabled && !user.phoneNumber) {
      toast.error('Please add a phone number in your Profile first.');
      return;
    }
    setToggleLoading('sms');
    try {
      await userService.updateMfaSettings({ isSmsOtpEnabled: !user.isSmsOtpEnabled });
      await refreshUser();
      toast.success(user.isSmsOtpEnabled ? 'SMS OTP disabled' : 'SMS OTP enabled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally {
      setToggleLoading('');
    }
  };

  // --- TOTP Setup ---
  const handleSetupTotp = async () => {
    setTotpLoading(true);
    try {
      const res = await mfaService.setup();
      setTotpSetup({ qrCode: res.data.qrCode, secret: res.data.secret });
      setTotpStep('setup');
    } catch (err) {
      toast.error('Failed to setup authenticator');
    } finally {
      setTotpLoading(false);
    }
  };

  const handleVerifyTotp = async (code) => {
    setTotpLoading(true);
    try {
      await mfaService.verify({ token: code });
      await refreshUser();
      setTotpStep('idle');
      setTotpSetup(null);
      toast.success('Authenticator app enabled!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid code');
    } finally {
      setTotpLoading(false);
    }
  };

  const handleDisableTotp = async () => {
    setTotpLoading(true);
    try {
      await mfaService.disable();
      await refreshUser();
      toast.success('Authenticator app disabled');
    } catch (err) {
      toast.error('Failed to disable');
    } finally {
      setTotpLoading(false);
    }
  };

  // --- Recovery Codes ---
  const handleGenerateRecoveryCodes = async () => {
    setRecoveryLoading(true);
    try {
      const res = await recoveryService.generate();
      setRecoveryCodes(res.data.codes);
      await refreshUser();
      toast.success('Recovery codes generated!');
    } catch (err) {
      toast.error('Failed to generate codes');
    } finally {
      setRecoveryLoading(false);
    }
  };

  const handleDownloadCodes = () => {
    if (!recoveryCodes) return;
    const text = `SecureAuth Demo - Recovery Codes\nGenerated: ${new Date().toISOString()}\n\n${recoveryCodes.map((c, i) => `${i + 1}. ${c}`).join('\n')}\n\n⚠️ Keep these codes safe. Each code can only be used once.`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'secureauth-recovery-codes.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">MFA Settings</h1>
          <p className="text-surface-400 mt-1">Configure your multi-factor authentication methods</p>
        </div>
        <SecurityScore score={user?.securityScore || 20} size={80} />
      </div>

      {/* MFA Status Overview */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">MFA Status</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Email OTP', enabled: user?.isEmailOtpEnabled, icon: HiMail },
            { label: 'SMS OTP', enabled: user?.isSmsOtpEnabled, icon: HiDeviceMobile },
            { label: 'Authenticator', enabled: user?.isMfaEnabled, icon: HiFingerPrint },
            { label: 'Recovery Codes', enabled: user?.hasRecoveryCodes, icon: HiKey },
          ].map(({ label, enabled, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3 p-3 bg-surface-800/30 rounded-xl">
              <Icon className={`w-5 h-5 ${enabled ? 'text-emerald-400' : 'text-surface-600'}`} />
              <span className="text-sm text-surface-300 flex-1">{label}</span>
              {enabled ? (
                <HiCheckCircle className="w-5 h-5 text-emerald-400" />
              ) : (
                <HiXCircle className="w-5 h-5 text-surface-600" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Email OTP */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500
                          flex items-center justify-center flex-shrink-0">
              <HiMail className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Email OTP</h3>
              <p className="text-sm text-surface-400">Receive verification codes via email</p>
            </div>
          </div>
          <button
            onClick={handleToggleEmailOtp}
            disabled={toggleLoading === 'email'}
            className={`toggle-switch ${user?.isEmailOtpEnabled ? 'bg-emerald-500' : 'bg-surface-700'}`}
          >
            <span className={`toggle-switch-knob ${user?.isEmailOtpEnabled ? 'translate-x-5' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      {/* SMS OTP */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500
                          flex items-center justify-center flex-shrink-0">
              <HiDeviceMobile className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">SMS OTP</h3>
              <p className="text-sm text-surface-400">
                Receive verification codes via text message
                {!user?.phoneNumber && ' (add phone number in Profile first)'}
              </p>
            </div>
          </div>
          <button
            onClick={handleToggleSmsOtp}
            disabled={toggleLoading === 'sms'}
            className={`toggle-switch ${user?.isSmsOtpEnabled ? 'bg-emerald-500' : 'bg-surface-700'}`}
          >
            <span className={`toggle-switch-knob ${user?.isSmsOtpEnabled ? 'translate-x-5' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      {/* Authenticator App */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500
                          flex items-center justify-center flex-shrink-0">
              <HiFingerPrint className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Authenticator App</h3>
              <p className="text-sm text-surface-400">Use Google Authenticator or Authy for TOTP codes</p>
            </div>
          </div>
          {user?.isMfaEnabled && (
            <span className="badge-success">Enabled</span>
          )}
        </div>

        {totpStep === 'idle' && !user?.isMfaEnabled && (
          <button onClick={handleSetupTotp} disabled={totpLoading} className="btn-primary max-w-xs">
            {totpLoading ? <LoadingSpinner size="sm" /> : 'Setup Authenticator'}
          </button>
        )}

        {totpStep === 'idle' && user?.isMfaEnabled && (
          <button onClick={handleDisableTotp} disabled={totpLoading} className="btn-danger max-w-xs">
            {totpLoading ? <LoadingSpinner size="sm" /> : 'Disable Authenticator'}
          </button>
        )}

        {totpStep === 'setup' && totpSetup && (
          <div className="space-y-6">
            <div className="bg-surface-800/50 rounded-xl p-6 text-center">
              <p className="text-sm text-surface-300 mb-4">
                Scan this QR code with your authenticator app:
              </p>
              <div className="inline-block p-4 bg-white rounded-2xl">
                <img src={totpSetup.qrCode} alt="TOTP QR Code" className="w-48 h-48" />
              </div>
              <div className="mt-4">
                <p className="text-xs text-surface-500 mb-1">Or enter this secret manually:</p>
                <code className="text-sm text-primary-400 bg-surface-800 px-3 py-1 rounded-lg font-mono select-all">
                  {totpSetup.secret}
                </code>
              </div>
            </div>

            <div>
              <p className="text-sm text-surface-300 mb-3 text-center">
                Enter the 6-digit code from your authenticator app:
              </p>
              <OtpInput length={6} onComplete={handleVerifyTotp} disabled={totpLoading} />
              {totpLoading && (
                <div className="mt-3 flex justify-center">
                  <LoadingSpinner size="sm" text="Verifying..." />
                </div>
              )}
            </div>

            <button onClick={() => { setTotpStep('idle'); setTotpSetup(null); }}
              className="btn-secondary max-w-xs">
              Cancel Setup
            </button>
          </div>
        )}
      </div>

      {/* Recovery Codes */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-500
                          flex items-center justify-center flex-shrink-0">
              <HiKey className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Recovery Codes</h3>
              <p className="text-sm text-surface-400">
                Backup codes for when you can't access other MFA methods
                {user?.hasRecoveryCodes && ` (${user.recoveryCodesCount} remaining, ${user.usedRecoveryCodesCount} used)`}
              </p>
            </div>
          </div>
        </div>

        {recoveryCodes ? (
          <div className="space-y-4">
            <div className="bg-surface-800/50 rounded-xl p-4">
              <p className="text-sm text-amber-400 mb-3 flex items-center gap-2">
                ⚠️ Save these codes securely. They will only be shown once!
              </p>
              <div className="grid grid-cols-2 gap-2">
                {recoveryCodes.map((code, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-surface-900/50 rounded-lg">
                    <span className="text-xs text-surface-500 w-5">{i + 1}.</span>
                    <code className="text-sm font-mono text-white select-all">{code}</code>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={handleDownloadCodes} className="btn-primary max-w-xs flex items-center gap-2">
                <HiDownload className="w-4 h-4" /> Download Codes
              </button>
              <button onClick={() => setRecoveryCodes(null)} className="btn-secondary max-w-xs">
                Done
              </button>
            </div>
          </div>
        ) : (
          <button onClick={handleGenerateRecoveryCodes} disabled={recoveryLoading}
            className="btn-primary max-w-xs flex items-center gap-2">
            {recoveryLoading ? (
              <LoadingSpinner size="sm" />
            ) : (
              <>
                <HiRefresh className="w-4 h-4" />
                {user?.hasRecoveryCodes ? 'Regenerate Codes' : 'Generate Recovery Codes'}
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default MfaSettings;
