import React, { useState } from 'react';
import { UserProfile } from '../types';
import {
  X,
  ShieldCheck,
  Fingerprint,
  Phone,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Smartphone,
  KeyRound,
  RefreshCw,
  UserCheck
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  user: UserProfile;
  onClose: () => void;
  onLoginSuccess: (user: Partial<UserProfile>) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, user, onClose, onLoginSuccess }) => {
  const [authMethod, setAuthMethod] = useState<'google' | 'phone' | 'email'>('google');
  
  // Email/Pass State
  const [email, setEmail] = useState(user.email || 'alex.mercer@example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [isSignUp, setIsSignUp] = useState(false);

  // Phone OTP State
  const [phoneNumber, setPhoneNumber] = useState('+1 (555) 019-2834');
  const [countryCode, setCountryCode] = useState('+1');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState(['4', '8', '2', '9', '1', '0']);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  // Google OAuth State
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);

  if (!isOpen) return null;

  const handleGoogleSignIn = () => {
    setIsGoogleSigningIn(true);
    setTimeout(() => {
      setIsGoogleSigningIn(false);
      onLoginSuccess({
        name: 'Alex Mercer (Google Verified)',
        email: 'alex.google@neural.ai',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        title: 'Staff AI Architect (Google OAuth)'
      });
      onClose();
    }, 1200);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) return;
    setOtpSent(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifyingOtp(true);
    setTimeout(() => {
      setIsVerifyingOtp(false);
      onLoginSuccess({
        name: 'Mobile Verified User',
        phone: `${countryCode} ${phoneNumber}`,
        title: 'Senior Engineer (Mobile Auth)',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
      });
      onClose();
    }, 1000);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess({
      email,
      name: email.split('@')[0].replace('.', ' '),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-md bg-[#111111] border border-red-900/40 rounded-3xl shadow-2xl p-6 space-y-5 glass-panel-red relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-red-900/30">
          <div className="flex items-center gap-2 font-mono">
            <ShieldCheck className="w-5 h-5 text-red-500 animate-pulse" />
            <h2 className="text-base font-extrabold text-white">Neural OS Identity Access</h2>
          </div>
          <button onClick={onClose} className="p-1.5 text-neutral-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Method Switcher Tabs */}
        <div className="grid grid-cols-3 gap-1 bg-black p-1 rounded-xl border border-neutral-800 text-xs font-mono">
          <button
            type="button"
            onClick={() => { setAuthMethod('google'); setOtpSent(false); }}
            className={`py-2 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-all ${
              authMethod === 'google'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Google</span>
          </button>

          <button
            type="button"
            onClick={() => { setAuthMethod('phone'); setOtpSent(false); }}
            className={`py-2 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-all ${
              authMethod === 'phone'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5 text-red-400" />
            <span>Phone OTP</span>
          </button>

          <button
            type="button"
            onClick={() => { setAuthMethod('email'); setOtpSent(false); }}
            className={`py-2 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-all ${
              authMethod === 'email'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email</span>
          </button>
        </div>

        {/* Tab 1: Google Sign In */}
        {authMethod === 'google' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-black border border-neutral-800 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-red-950/60 border border-red-800/40 mx-auto flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">One-Tap Google Authentication</h3>
                <p className="text-[11px] text-neutral-400 mt-1 font-sans">
                  Sign in or create an account with your Google profile to sync candidate resumes, interview history, and applications across devices.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleSigningIn}
              className="w-full py-3.5 rounded-xl bg-white hover:bg-neutral-100 text-black font-extrabold text-xs shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              {isGoogleSigningIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-red-600" />
                  <span>Connecting to Google OAuth...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Tab 2: Phone Number OTP Sign In */}
        {authMethod === 'phone' && (
          <div className="space-y-4 font-mono text-xs">
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-3">
                <div>
                  <label className="text-neutral-300 font-bold block mb-1">Select Country / Code</label>
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
                  >
                    <option value="+1">🇺🇸 United States (+1)</option>
                    <option value="+91">🇮🇳 India (+91)</option>
                    <option value="+44">🇬🇧 United Kingdom (+44)</option>
                    <option value="+61">🇦🇺 Australia (+61)</option>
                    <option value="+49">🇩🇪 Germany (+49)</option>
                    <option value="+81">🇯🇵 Japan (+81)</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-300 font-bold block mb-1">Mobile Phone Number</label>
                  <div className="flex items-center gap-2">
                    <span className="p-2.5 rounded-xl bg-black text-red-400 font-bold border border-neutral-800">
                      {countryCode}
                    </span>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="(555) 000-0000"
                      className="w-full p-2.5 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
                      required
                    />
                  </div>
                  <p className="text-[10px] text-neutral-500 mt-1">We will send a 6-digit verification code via SMS text message.</p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 text-white font-bold text-xs shadow-lg shadow-red-600/30 flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Send SMS Verification Code</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="p-3 rounded-xl bg-black border border-emerald-900/40 text-emerald-400 text-[11px] flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Code sent to {countryCode} {phoneNumber}
                  </span>
                  <button type="button" onClick={() => setOtpSent(false)} className="text-neutral-400 underline hover:text-white">
                    Edit
                  </button>
                </div>

                <div>
                  <label className="text-neutral-300 font-bold block mb-2 text-center">Enter 6-Digit SMS Verification Code</label>
                  <div className="flex items-center justify-center gap-2">
                    {otpCode.map((digit, idx) => (
                      <input
                        key={idx}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => {
                          const newCode = [...otpCode];
                          newCode[idx] = e.target.value;
                          setOtpCode(newCode);
                        }}
                        className="w-10 h-12 text-center text-lg font-bold rounded-xl bg-black text-white border border-red-900/50 focus:outline-none focus:border-red-500"
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isVerifyingOtp}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 text-white font-bold text-xs shadow-lg shadow-red-600/30 flex items-center justify-center gap-2"
                >
                  {isVerifyingOtp ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      <span>Verifying Mobile OTP...</span>
                    </>
                  ) : (
                    <>
                      <UserCheck className="w-4 h-4" />
                      <span>Verify OTP & Sign In</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Tab 3: Email & Password Sign In / Sign Up */}
        {authMethod === 'email' && (
          <form onSubmit={handleEmailSubmit} className="space-y-3 text-xs font-mono">
            <div>
              <label className="text-neutral-300 font-bold block mb-1">Email Identifier</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
                required
              />
            </div>

            <div>
              <label className="text-neutral-300 font-bold block mb-1">Encrypted Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 text-white font-bold text-xs shadow-lg shadow-red-600/30 flex items-center justify-center gap-2"
            >
              <KeyRound className="w-4 h-4" />
              <span>{isSignUp ? 'Create New Account' : 'Authenticate Session'}</span>
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-[11px] text-neutral-400 hover:text-red-400 underline"
              >
                {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
