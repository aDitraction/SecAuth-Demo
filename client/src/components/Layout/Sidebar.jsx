import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  HiViewGrid, HiUser, HiShieldCheck, HiKey,
  HiLogout, HiLockClosed
} from 'react-icons/hi';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: HiViewGrid },
  { to: '/profile', label: 'Profile', icon: HiUser },
  { to: '/mfa-settings', label: 'MFA Settings', icon: HiShieldCheck },
  { to: '/security', label: 'Security Center', icon: HiLockClosed },
];

const Sidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-[calc(100vh-4rem)] bg-surface-900/50 border-r border-white/5 p-4">
      {/* User card */}
      <div className="glass-card p-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl
                        flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user?.name || 'User'}</p>
            <p className="text-xs text-surface-400 truncate">{user?.email || ''}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${user?.securityScore >= 60 ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          <span className="text-xs text-surface-400">Security Score: {user?.securityScore || 20}%</span>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button onClick={handleLogout}
        className="sidebar-link text-red-400 hover:bg-red-500/10 hover:text-red-300 mt-4">
        <HiLogout className="w-5 h-5 flex-shrink-0" />
        <span className="text-sm font-medium">Sign Out</span>
      </button>
    </aside>
  );
};

export default Sidebar;
