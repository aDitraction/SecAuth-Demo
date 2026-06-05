import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HiShieldCheck, HiMenu, HiX, HiLogout, HiUser, HiCog, HiHome } from 'react-icons/hi';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-900/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center
                          group-hover:shadow-glow-sm transition-all duration-300">
              <HiShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white hidden sm:block">
              Secure<span className="text-primary-400">Auth</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${isActive('/') ? 'text-white bg-white/10' : 'text-surface-400 hover:text-white hover:bg-white/5'}`}>
              Home
            </Link>
            <Link to="/about" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${isActive('/about') ? 'text-white bg-white/10' : 'text-surface-400 hover:text-white hover:bg-white/5'}`}>
              About MFA
            </Link>
            {isAuthenticated ? (
              <Link to="/dashboard" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive('/dashboard') ? 'text-white bg-white/10' : 'text-surface-400 hover:text-white hover:bg-white/5'}`}>
                Dashboard
              </Link>
            ) : null}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10
                           hover:bg-white/10 transition-all duration-200"
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg
                                flex items-center justify-center text-white text-xs font-bold">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <span className="text-sm text-white hidden sm:block">{user?.name || 'User'}</span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 glass-card p-2 animate-slide-down">
                    <div className="px-3 py-2 border-b border-white/10 mb-2">
                      <p className="text-sm font-medium text-white">{user?.name}</p>
                      <p className="text-xs text-surface-400">{user?.email}</p>
                    </div>
                    <Link to="/dashboard" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-surface-300 hover:bg-white/5 hover:text-white transition-colors">
                      <HiHome className="w-4 h-4" /> Dashboard
                    </Link>
                    <Link to="/profile" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-surface-300 hover:bg-white/5 hover:text-white transition-colors">
                      <HiUser className="w-4 h-4" /> Profile
                    </Link>
                    <Link to="/mfa-settings" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-surface-300 hover:bg-white/5 hover:text-white transition-colors">
                      <HiCog className="w-4 h-4" /> MFA Settings
                    </Link>
                    <hr className="border-white/10 my-2" />
                    <button onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                      <HiLogout className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login"
                  className="px-4 py-2 text-sm font-medium text-surface-300 hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link to="/register"
                  className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-primary-600 to-accent-600
                           text-white rounded-xl hover:shadow-glow-sm transition-all duration-200">
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-surface-400 hover:text-white">
              {mobileOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-900/95 backdrop-blur-xl border-t border-white/5 animate-slide-down">
          <div className="px-4 py-4 space-y-1">
            <Link to="/" onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-surface-300 hover:bg-white/5 hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/about" onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-surface-300 hover:bg-white/5 hover:text-white transition-colors">
              About MFA
            </Link>
            {isAuthenticated && (
              <Link to="/dashboard" onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-surface-300 hover:bg-white/5 hover:text-white transition-colors">
                Dashboard
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
