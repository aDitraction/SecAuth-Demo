import { Link } from 'react-router-dom';
import { HiShieldCheck } from 'react-icons/hi';

const Footer = () => {
  return (
    <footer className="bg-surface-950 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <HiShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Secure<span className="text-primary-400">Auth</span>
              </span>
            </div>
            <p className="text-sm text-surface-400 leading-relaxed">
              Explore modern Multi-Factor Authentication methods.
              Built for educational and portfolio purposes.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-surface-400 hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-sm text-surface-400 hover:text-primary-400 transition-colors">About MFA</Link></li>
              <li><Link to="/login" className="text-sm text-surface-400 hover:text-primary-400 transition-colors">Sign In</Link></li>
              <li><Link to="/register" className="text-sm text-surface-400 hover:text-primary-400 transition-colors">Get Started</Link></li>
            </ul>
          </div>

          {/* Auth Methods */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Auth Methods</h3>
            <ul className="space-y-2">
              <li className="text-sm text-surface-400">Email + Password</li>
              <li className="text-sm text-surface-400">Email OTP</li>
              <li className="text-sm text-surface-400">SMS OTP</li>
              <li className="text-sm text-surface-400">Authenticator App (TOTP)</li>
              <li className="text-sm text-surface-400">Recovery Codes</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-surface-500">
            © {new Date().getFullYear()} SecureAuth Demo. Built for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
