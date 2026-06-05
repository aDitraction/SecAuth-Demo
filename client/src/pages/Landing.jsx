import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import {
  HiShieldCheck, HiLockClosed, HiMail, HiDeviceMobile,
  HiKey, HiFingerPrint, HiChartBar, HiCheckCircle,
  HiArrowRight, HiLightningBolt
} from 'react-icons/hi';

const stats = [
  { value: '99.9%', label: 'Attack Prevention', icon: HiShieldCheck },
  { value: '80%', label: 'Breaches Prevented by MFA', icon: HiLockClosed },
  { value: '5+', label: 'Auth Methods', icon: HiKey },
  { value: '< 30s', label: 'Verification Time', icon: HiLightningBolt },
];

const methods = [
  {
    icon: HiLockClosed,
    title: 'Email + Password',
    desc: 'Classic credentials with bcrypt hashing and JWT tokens.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: HiMail,
    title: 'Email OTP',
    desc: 'One-time passcode delivered to your email inbox.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: HiDeviceMobile,
    title: 'SMS OTP',
    desc: 'Verification code sent via text message to your phone.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: HiFingerPrint,
    title: 'Authenticator App',
    desc: 'Time-based one-time passwords via Google Authenticator.',
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: HiKey,
    title: 'Recovery Codes',
    desc: 'Backup codes for account recovery when other methods fail.',
    color: 'from-red-500 to-rose-500',
  },
];

const benefits = [
  'Prevents 99.9% of automated attacks',
  'Protects against password breaches',
  'Adds a second layer of identity verification',
  'Required by most security compliance frameworks',
  'Easy to implement with modern tools',
  'Multiple methods for user convenience',
];

const Landing = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-surface-950 mesh-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10
                        border border-primary-500/20 mb-8 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
            <span className="text-sm text-primary-300 font-medium">Open-Source MFA Demo Platform</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up">
            <span className="text-white">Explore Modern</span>
            <br />
            <span className="gradient-text-hero">Multi-Factor Authentication</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-surface-400 max-w-2xl mx-auto mb-10 animate-slide-up opacity-0 delay-200"
             style={{ animationFillMode: 'forwards' }}>
            Experience 5 different authentication methods from a single platform.
            Learn, demo, and integrate MFA into your applications.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up opacity-0 delay-400"
               style={{ animationFillMode: 'forwards' }}>
            <Link to={isAuthenticated ? '/dashboard' : '/register'}
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold
                       rounded-2xl hover:shadow-glow-md transition-all duration-300 flex items-center gap-2
                       hover:scale-105 active:scale-[0.98]">
              {isAuthenticated ? 'Go to Dashboard' : 'Get Started Free'}
              <HiArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/about"
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold
                       rounded-2xl hover:bg-white/10 transition-all duration-300
                       hover:scale-105 active:scale-[0.98]">
              Learn About MFA
            </Link>
          </div>

          {/* Floating shield illustration */}
          <div className="mt-16 relative animate-slide-up opacity-0 delay-600" style={{ animationFillMode: 'forwards' }}>
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-500/20 to-accent-500/20
                          rounded-3xl flex items-center justify-center animate-float
                          border border-white/10 shadow-glow-lg">
              <HiShieldCheck className="w-16 h-16 text-primary-400" />
            </div>
            {/* Orbiting dots */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 animate-spin-slow">
              <div className="absolute top-0 left-1/2 w-3 h-3 -translate-x-1/2 bg-accent-400 rounded-full opacity-60" />
              <div className="absolute bottom-0 left-1/2 w-2 h-2 -translate-x-1/2 bg-purple-400 rounded-full opacity-40" />
              <div className="absolute top-1/2 left-0 w-2 h-2 -translate-y-1/2 bg-primary-400 rounded-full opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label, icon: Icon }, i) => (
              <div key={i} className="text-center p-6 animate-slide-up opacity-0"
                   style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'forwards' }}>
                <Icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{value}</p>
                <p className="text-sm text-surface-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is MFA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">What is Multi-Factor Authentication?</h2>
            <p className="text-lg text-surface-400 max-w-2xl mx-auto">
              MFA adds extra layers of security by requiring two or more verification factors
              to gain access to an account, making it significantly harder for unauthorized users.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Something You Know', desc: 'Passwords, PINs, or security questions.', icon: HiLockClosed },
              { num: '02', title: 'Something You Have', desc: 'Phone, hardware token, or authenticator app.', icon: HiDeviceMobile },
              { num: '03', title: 'Something You Are', desc: 'Biometrics like fingerprints or face recognition.', icon: HiFingerPrint },
            ].map((item, i) => (
              <div key={i} className="glass-card-hover p-8 group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-extrabold text-white/10 group-hover:text-primary-500/30 transition-colors">
                    {item.num}
                  </span>
                  <item.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-surface-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Why Use MFA?</h2>
              <p className="text-surface-400 mb-8">
                Multi-factor authentication is the single most effective way to protect your accounts
                from unauthorized access.
              </p>
              <ul className="space-y-3">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <HiCheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-surface-300 text-sm">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="glass-card p-8 w-full max-w-sm">
                <HiChartBar className="w-12 h-12 text-primary-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Security Impact</h3>
                <div className="space-y-4 mt-6">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-surface-400">Without MFA</span>
                      <span className="text-red-400">Vulnerable</span>
                    </div>
                    <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
                      <div className="h-full w-[20%] bg-red-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-surface-400">With MFA</span>
                      <span className="text-emerald-400">Protected</span>
                    </div>
                    <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
                      <div className="h-full w-[95%] bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Auth Methods Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Authentication Methods</h2>
            <p className="text-lg text-surface-400">
              Explore each method implemented in this demo platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {methods.map(({ icon: Icon, title, desc, color }, i) => (
              <div key={i} className="glass-card-hover p-6 group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color}
                              flex items-center justify-center mb-4 group-hover:scale-110
                              transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-surface-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-600/10" />
            <div className="relative">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Explore?</h2>
              <p className="text-surface-400 mb-8">
                Create an account and experience all MFA methods firsthand.
              </p>
              <Link to={isAuthenticated ? '/dashboard' : '/register'}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600
                         to-accent-600 text-white font-semibold rounded-2xl hover:shadow-glow-md
                         transition-all duration-300 hover:scale-105">
                {isAuthenticated ? 'View Dashboard' : 'Create Free Account'}
                <HiArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
