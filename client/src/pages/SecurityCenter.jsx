import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/authService';
import SecurityScore from '../components/UI/SecurityScore';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import {
  HiShieldCheck, HiCheckCircle, HiXCircle, HiClock,
  HiDesktopComputer, HiExclamation, HiLightningBolt
} from 'react-icons/hi';

const SecurityCenter = () => {
  const { user } = useAuth();
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await userService.getActivity();
        setActivity(res.data.loginHistory || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const getMethodLabel = (method) => {
    const map = { password: 'Password', email_otp: 'Email OTP', sms_otp: 'SMS OTP', totp: 'Authenticator', recovery: 'Recovery' };
    return map[method] || method;
  };

  const recommendations = [
    { text: 'Enable Authenticator App (TOTP)', done: user?.isMfaEnabled, impact: 'High' },
    { text: 'Enable Email OTP', done: user?.isEmailOtpEnabled, impact: 'Medium' },
    { text: 'Enable SMS OTP', done: user?.isSmsOtpEnabled, impact: 'Medium' },
    { text: 'Generate Recovery Codes', done: user?.hasRecoveryCodes, impact: 'High' },
    { text: 'Add Phone Number', done: !!user?.phoneNumber, impact: 'Low' },
  ];

  const successLogins = activity.filter(a => a.success).length;
  const failedLogins = activity.filter(a => !a.success).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white">Security Center</h1>
        <p className="text-surface-400 mt-1">Monitor and improve your account security</p>
      </div>

      {/* Security Overview */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-6 flex flex-col items-center">
          <SecurityScore score={user?.securityScore || 20} size={100} />
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-surface-400">Total Logins</span>
            <HiClock className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white">{activity.length}</p>
          <span className="text-xs text-surface-500">all-time attempts</span>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-surface-400">Successful</span>
            <HiCheckCircle className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-emerald-400">{successLogins}</p>
          <span className="text-xs text-surface-500">verified logins</span>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-surface-400">Failed</span>
            <HiXCircle className="w-5 h-5 text-red-400" />
          </div>
          <p className="text-2xl font-bold text-red-400">{failedLogins}</p>
          <span className="text-xs text-surface-500">blocked attempts</span>
        </div>
      </div>

      {/* Recommendations */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <HiLightningBolt className="w-5 h-5 text-amber-400" />
          Security Recommendations
        </h3>
        <div className="space-y-3">
          {recommendations.map((rec, i) => (
            <div key={i} className={`flex items-center gap-4 p-3 rounded-xl
              ${rec.done ? 'bg-emerald-500/5 border border-emerald-500/10' : 'bg-amber-500/5 border border-amber-500/10'}`}>
              {rec.done ? (
                <HiCheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              ) : (
                <HiExclamation className="w-5 h-5 text-amber-400 flex-shrink-0" />
              )}
              <span className={`text-sm flex-1 ${rec.done ? 'text-surface-300 line-through' : 'text-white'}`}>
                {rec.text}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full
                ${rec.impact === 'High' ? 'bg-red-500/10 text-red-400' :
                  rec.impact === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                  'bg-blue-500/10 text-blue-400'}`}>
                {rec.impact} impact
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Login Activity History */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <HiDesktopComputer className="w-5 h-5 text-blue-400" />
          Login Activity History
        </h3>

        {loading ? (
          <LoadingSpinner size="md" text="Loading activity..." />
        ) : activity.length === 0 ? (
          <p className="text-sm text-surface-500 text-center py-8">No login activity recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-surface-400 border-b border-white/5">
                  <th className="text-left py-3 px-3 font-medium">Method</th>
                  <th className="text-left py-3 px-3 font-medium">Date & Time</th>
                  <th className="text-left py-3 px-3 font-medium hidden md:table-cell">User Agent</th>
                  <th className="text-left py-3 px-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {activity.map((entry, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                    <td className="py-3 px-3">
                      <span className="badge-info">{getMethodLabel(entry.method)}</span>
                    </td>
                    <td className="py-3 px-3 text-surface-400">
                      {new Date(entry.timestamp).toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-surface-500 text-xs max-w-[200px] truncate hidden md:table-cell">
                      {entry.userAgent?.substring(0, 60) || 'Unknown'}
                    </td>
                    <td className="py-3 px-3">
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

export default SecurityCenter;
