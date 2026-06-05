import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/authService';
import toast from 'react-hot-toast';
import { HiUser, HiMail, HiPhone, HiCalendar, HiClock } from 'react-icons/hi';

const Profile = () => {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await userService.updateProfile({ name, phoneNumber });
      await refreshUser();
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white">Profile</h1>
        <p className="text-surface-400 mt-1">Manage your account information</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl
                        flex items-center justify-center text-white text-3xl font-bold mb-4">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <h2 className="text-xl font-bold text-white">{user?.name}</h2>
          <p className="text-sm text-surface-400 mt-1">{user?.email}</p>

          <div className="w-full mt-6 space-y-3">
            <div className="flex items-center gap-3 text-left">
              <HiCalendar className="w-4 h-4 text-surface-500" />
              <div>
                <p className="text-xs text-surface-500">Member since</p>
                <p className="text-sm text-surface-300">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-left">
              <HiClock className="w-4 h-4 text-surface-500" />
              <div>
                <p className="text-xs text-surface-500">Last login</p>
                <p className="text-sm text-surface-300">
                  {user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'First session'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Edit Profile</h3>
          <form onSubmit={handleUpdate} className="space-y-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-surface-300 mb-2">
                <HiUser className="w-4 h-4" /> Full Name
              </label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                className="input-field" placeholder="Your name" />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-surface-300 mb-2">
                <HiMail className="w-4 h-4" /> Email
              </label>
              <input type="email" value={user?.email || ''} disabled
                className="input-field opacity-50 cursor-not-allowed" />
              <p className="text-xs text-surface-500 mt-1">Email cannot be changed</p>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-surface-300 mb-2">
                <HiPhone className="w-4 h-4" /> Phone Number
              </label>
              <input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)}
                className="input-field" placeholder="+1 234 567 8900" />
              <p className="text-xs text-surface-500 mt-1">Required for SMS OTP authentication</p>
            </div>
            <button type="submit" disabled={loading} className="btn-primary max-w-xs">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
