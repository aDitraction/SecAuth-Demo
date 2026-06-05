import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/authService';
import SecurityScore from '../components/UI/SecurityScore';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import {
  HiShieldCheck, HiMail, HiDeviceMobile, HiFingerPrint,
  HiKey, HiLockClosed, HiClock, HiCheckCircle, HiXCircle,
  HiArrowRight, HiChartBar
} from 'react-icons/hi';

const authMethods = [
  { key: 'password', icon: HiLockClosed, title: 'Email + Password', desc: 'Classic credential-based login', color: 'from-blue-500 to-cyan-500', always: true },
  { key: 'email_otp', icon: HiMail, title: 'Email OTP', desc: 'One-time code via email', color: 'from-purple-500 to-pink-500', field: 'isEmailOtpEnabled' },
  { key: 'sms_otp', icon: HiDeviceMobile, title: 'SMS OTP', desc: 'Verification code via SMS', color: 'from-emerald-500 to-teal-500', field: 'isSmsOtpEnabled' },
  { key: 'totp', icon: HiFingerPrint, title: 'Authenticator App', desc: 'TOTP via Google Authenticator', color: 'from-orange-500 to-amber-500', field: 'isMfaEnabled' },
  { key: 'recovery', icon: HiKey, title: 'Recovery Codes', desc: 'Backup one-time-use codes', color: 'from-red-500 to-rose-500', field: 'hasRecoveryCodes' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [activity, setActivity] = useState([]);
  const [loadingActivity, setLoadingActivity] = useState(true);

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await userService.getActivity();
        setActivity(res.data.loginHistory || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingActivity(false);
      }
    };
    fetchActivity();
  }, []);

  const getMethodLabel = (method) => {
    const map = { password: 'Password', email_otp: 'Email OTP', sms_otp: 'SMS OTP', totp: 'TOTP', recovery: 'Recovery' };
    return map[method] || method;
  };

  const enabledCount = [user?.isEmailOtpEnabled, user?.isSmsOtpEnabled, user?.isMfaEnabled, user?.hasRecoveryCodes].filter(Boolean).length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Welcome back, <span className="gradient-text">{user?.name || 'User'}</span>
          </h1>
          <p className="text-surface-400 mt-1">Here's your authentication overview</p>
        </div>
        <Link to="/mfa-settings"
          className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-sm
                   font-semibold rounded-xl hover:shadow-glow-sm transition-all duration-200
                   flex items-center gap-2">
          <HiShieldCheck className="w-4 h-4" /> MFA Settings
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-surface-400">Security Score</span>
            <HiChartBar className="w-5 h-5 text-primary-400" />
          </div>
          <p className="text-2xl font-bold text-white">{user?.securityScore || 20}%</p>
          <div className="h-1.5 bg-surface-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500"
                 style={{ width: `${user?.securityScore || 20}%` }} />
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-surface-400">MFA Methods</span>
            <HiShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white">{enabledCount} / 4</p>
          <span className="text-xs text-surface-500">methods enabled</span>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-surface-400">Recovery Codes</span>
            <HiKey className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-white">{user?.recoveryCodesCount || 0}</p>
          <span className="text-xs text-surface-500">codes remaining</span>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-surface-400">Last Login</span>
            <HiClock className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-lg font-bold text-white">
            {user?.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'First login'}
          </p>
          <span className="text-xs text-surface-500">
            {user?.lastLogin ? new Date(user.lastLogin).toLocaleTimeString() : 'Welcome!'}
          </span>
        </div>
      </div>

      {/* Security Score + Auth Methods */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Security Score Meter */}
        <div className="glass-card p-6 flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold text-white mb-4">Security Score</h3>
          <SecurityScore score={user?.securityScore || 20} size={140} />
          <p className="text-xs text-surface-400 mt-4 text-center">
            Enable more MFA methods to increase your score
          </p>
        </div>

        {/* Auth Methods Grid */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Authentication Methods</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {authMethods.map(({ key, icon: Icon, title, desc, color, always, field }) => {
              const enabled = always || (field && user?.[field]);
              return (
                <div key={key} className="glass-card p-4 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color}
                                flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white">{title}</p>
                    <p className="text-xs text-surface-400 truncate">{desc}</p>
                  </div>
                  {enabled ? (
                    <span className="badge-success">Active</span>
                  ) : (
                    <span className="badge-warning">Off</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Recent Login Activity</h3>
          <Link to="/security" className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1">
            View All <HiArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {loadingActivity ? (
          <LoadingSpinner size="sm" text="Loading activity..." />
        ) : activity.length === 0 ? (
          <p className="text-sm text-surface-500 text-center py-4">No login activity yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-surface-400 border-b border-white/5">
                  <th className="text-left py-3 px-2 font-medium">Method</th>
                  <th className="text-left py-3 px-2 font-medium">Time</th>
                  <th className="text-left py-3 px-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {activity.slice(0, 5).map((entry, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    <td className="py-3 px-2">
                      <span className="badge-info">{getMethodLabel(entry.method)}</span>
                    </td>
                    <td className="py-3 px-2 text-surface-400">
                      {new Date(entry.timestamp).toLocaleString()}
                    </td>
                    <td className="py-3 px-2">
                      {entry.success ? (
                        <span className="flex items-center gap-1 text-emerald-400">
                          <HiCheckCircle className="w-4 h-4" /> Success
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-red-400">
                          <HiXCircle className="w-4 h-4" /> Failed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
