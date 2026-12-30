import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Mail, 
  Lock, 
  User as UserIcon, 
  GraduationCap, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_USERS } from '../services/dataService';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, switchUser, currentUser } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  
  // Registration form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [major, setMajor] = useState('Computer Science');
  const [gradYear, setGradYear] = useState('2027');
  
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.toLowerCase().endsWith('.edu') && !email.toLowerCase().includes('univ') && !email.toLowerCase().includes('campus')) {
      setError('Please provide a valid institutional student email (ending in .edu or university domain)');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters');
      return;
    }

    // Trigger verification code step
    setIsVerifying(true);
  };

  const handleConfirmCode = () => {
    // Verified!
    setIsAuthModalOpen(false);
    setIsVerifying(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-md rounded-3xl bg-[#0B110B] border border-[#39FF14]/30 shadow-2xl p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#111A12] text-[#A0A8A0] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!isVerifying ? (
          <div>
            
            <div className="text-center pb-4 border-b border-[#39FF14]/15">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#111A12] border border-[#39FF14] flex items-center justify-center text-[#39FF14] mb-2 shadow-neon-sm">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-xl font-bold text-white font-display">
                {mode === 'login' ? 'Verified Student Login' : 'Create Student Account'}
              </h2>
              <p className="text-xs text-[#A0A8A0] mt-0.5">
                Institutional ID verification required for trust & safety
              </p>
            </div>

            {/* Quick Demo Switcher Strip */}
            <div className="mt-4 p-3 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 space-y-2">
              <span className="text-[10px] font-mono uppercase text-[#39FF14] font-semibold block">
                ⚡ Instant Demo Logins (Click to Switch):
              </span>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {DEMO_USERS.map(user => (
                  <button
                    key={user.id}
                    onClick={() => {
                      switchUser(user.id);
                      setIsAuthModalOpen(false);
                    }}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      currentUser.id === user.id
                        ? 'bg-[#39FF14]/20 border-[#39FF14] text-white font-bold'
                        : 'bg-[#050805] border-white/10 text-[#A0A8A0] hover:text-white'
                    }`}
                  >
                    <div className="truncate font-semibold text-white">{user.name.split(' ')[0]}</div>
                    <div className="text-[10px] text-[#A0A8A0]">{user.role === 'admin' ? 'Admin' : user.major.split(' ')[0]}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Standard Form */}
            <form onSubmit={handleRegister} className="mt-5 space-y-3.5">
              
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1">
                    Full Name *
                  </label>
                  <div className="relative flex items-center">
                    <UserIcon className="w-4 h-4 text-[#A0A8A0] absolute left-3" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Maya Lin"
                      required
                      className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#111A12] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1">
                  Institutional Email (.edu) *
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-[#A0A8A0] absolute left-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student.name@university.edu"
                    required
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#111A12] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1">
                  Password *
                </label>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 text-[#A0A8A0] absolute left-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#111A12] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
                  />
                </div>
              </div>

              {error && (
                <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40 text-xs text-rose-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#39FF14] text-black font-extrabold text-sm hover:bg-[#A3FF6F] shadow-neon transition-all"
              >
                {mode === 'login' ? 'Sign In to Campus Ecosystem' : 'Verify Student Email'}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-xs text-[#A0A8A0] hover:text-[#39FF14]"
                >
                  {mode === 'login' ? "Don't have an account? Register with .edu" : 'Already verified? Sign in'}
                </button>
              </div>

            </form>

          </div>
        ) : (
          /* Email Verification Code Step */
          <div className="text-center py-4 space-y-4">
            <Mail className="w-12 h-12 text-[#39FF14] mx-auto animate-bounce" />
            <h3 className="text-xl font-bold text-white font-display">Check Your Student Inbox</h3>
            <p className="text-xs text-[#A0A8A0] leading-relaxed">
              We sent a 6-digit campus verification token to <strong className="text-white">{email}</strong>.
            </p>
            
            <input
              type="text"
              maxLength={6}
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="1 2 3 4 5 6"
              className="text-center text-2xl font-mono tracking-widest py-2 rounded-xl bg-[#111A12] border border-[#39FF14] text-white w-48 mx-auto block"
            />

            <button
              onClick={handleConfirmCode}
              className="w-full py-2.5 rounded-xl bg-[#39FF14] text-black font-extrabold text-sm hover:bg-[#A3FF6F]"
            >
              Verify & Enter SUSPLY
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
