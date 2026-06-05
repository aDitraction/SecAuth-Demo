import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Layout/Navbar';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { HiUserAdd, HiCheckCircle, HiXCircle } from 'react-icons/hi';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const passwordChecks = [
    { label: 'At least 6 characters', valid: password.length >= 6 },
    { label: 'Contains a number', valid: /\d/.test(password) },
    { label: 'Contains uppercase letter', valid: /[A-Z]/.test(password) },
    { label: 'Passwords match', valid: password && confirmPassword && password === confirmPassword },
  ];

  const passwordStrength = passwordChecks.filter(c => c.valid).length;

  const strengthColor = () => {
    if (passwordStrength <= 1) return 'bg-red-500';
    if (passwordStrength <= 2) return 'bg-amber-500';
    if (passwordStrength <= 3) return 'bg-blue-500';
    return 'bg-emerald-500';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-950 mesh-bg flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 pt-20 pb-10">
        <div className="w-full max-w-md">
          <div className="glass-card p-8 animate-slide-up">
            <div className="text-center mb-8">
              <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl
                            flex items-center justify-center mx-auto mb-4">
                <HiUserAdd className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Create Account</h1>
              <p className="text-surface-400 text-sm mt-1">Start exploring MFA methods</p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-6 text-center">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-2">Full Name</label>
                <input
                  type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe" required className="input-field"
                />
              </div>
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
                {/* Password strength bar */}
                {password && (
                  <div className="mt-2">
                    <div className="h-1.5 bg-surface-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${strengthColor()} rounded-full transition-all duration-300`}
                        style={{ width: `${(passwordStrength / 4) * 100}%` }}
                      />
                    </div>
                    <div className="mt-2 space-y-1">
                      {passwordChecks.slice(0, 3).map((check, i) => (
                        <div key={i} className="flex items-center gap-2">
                          {check.valid ? (
                            <HiCheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <HiXCircle className="w-3.5 h-3.5 text-surface-600" />
                          )}
                          <span className={`text-xs ${check.valid ? 'text-surface-300' : 'text-surface-500'}`}>
                            {check.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-2">Confirm Password</label>
                <input
                  type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••" required className="input-field"
                />
                {confirmPassword && (
                  <div className="flex items-center gap-2 mt-2">
                    {password === confirmPassword ? (
                      <><HiCheckCircle className="w-3.5 h-3.5 text-emerald-400" /><span className="text-xs text-surface-300">Passwords match</span></>
                    ) : (
                      <><HiXCircle className="w-3.5 h-3.5 text-red-400" /><span className="text-xs text-red-400">Passwords don't match</span></>
                    )}
                  </div>
                )}
              </div>

              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? <LoadingSpinner size="sm" /> : 'Create Account'}
              </button>
            </form>

            <p className="text-center text-sm text-surface-400 mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
