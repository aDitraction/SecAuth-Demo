import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Layout/Navbar';
import { HiMail, HiArrowLeft } from 'react-icons/hi';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulated — no actual email sending
    setSent(true);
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
                <HiMail className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">
                {sent ? 'Check Your Email' : 'Reset Password'}
              </h1>
              <p className="text-surface-400 text-sm mt-1">
                {sent
                  ? 'We\'ve sent a password reset link to your email.'
                  : 'Enter your email to receive a reset link.'}
              </p>
            </div>

            {!sent ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-surface-300 mb-2">Email Address</label>
                  <input
                    type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com" required className="input-field"
                  />
                </div>
                <button type="submit" className="btn-primary">Send Reset Link</button>
              </form>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
                  <HiMail className="w-8 h-8 text-emerald-400" />
                </div>
                <p className="text-sm text-surface-400">
                  If an account exists for <span className="text-white font-medium">{email}</span>,
                  you'll receive a reset link shortly.
                </p>
                <p className="text-xs text-surface-500">
                  (This is a demo — no actual email is sent)
                </p>
              </div>
            )}

            <Link to="/login"
              className="flex items-center justify-center gap-2 text-sm text-primary-400 hover:text-primary-300 mt-6">
              <HiArrowLeft className="w-4 h-4" /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
