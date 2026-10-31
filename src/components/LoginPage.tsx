import React, { useState } from 'react';
import { UserProfile } from '../types';
import { AqenixLogo } from './AqenixLogo';
import {
  ShieldCheck,
  Smartphone,
  Mail,
  Lock,
  Phone,
  CheckCircle2,
  Brain,
  Sparkles,
  KeyRound,
  RefreshCw,
  UserCheck,
  ArrowRight,
  Fingerprint,
  Building2,
  User,
  Home
} from 'lucide-react';

interface LoginPageProps {
  user: UserProfile;
  onLoginSuccess: (user: Partial<UserProfile>) => void;
  onNavigateTab: (tab: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ user, onLoginSuccess, onNavigateTab }) => {
  const [authMethod, setAuthMethod] = useState<'google' | 'phone' | 'email'>('google');

  // Email State
  const [email, setEmail] = useState(user.email || 'alex.mercer@example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [isSignUp, setIsSignUp] = useState(false);

  // Phone OTP State
  const [phoneNumber, setPhoneNumber] = useState('5550192834');
  const [countryCode, setCountryCode] = useState('+1');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState(['5', '9', '2', '0', '1', '4']);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  // Google OAuth State
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);

  const handleGoogleSignIn = () => {
    setIsGoogleSigningIn(true);
    setTimeout(() => {
      setIsGoogleSigningIn(false);
      onLoginSuccess({
        name: 'Alex Mercer (Google Single Sign-On)',
        email: 'alex.google@neural.ai',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        title: 'Staff AI Systems Architect (Google Account)',
      });
      onNavigateTab('dashboard');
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
        name: 'Mobile Phone Account',
        phone: `${countryCode} ${phoneNumber}`,
        title: 'Senior Engineer (SMS Verified)',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
      });
      onNavigateTab('dashboard');
    }, 1000);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess({
      email,
      name: email.split('@')[0].replace('.', ' '),
    });
    onNavigateTab('dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 font-sans">
      {/* Brand & Page Header */}
      <div className="text-center space-y-3">
        <div className="flex justify-center mb-2">
          <AqenixLogo size="lg" showText={true} showSubtitle={true} theme="dark" animated={true} />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Sign In to Your Career Operating System
        </h1>
        <p className="text-xs text-neutral-400 max-w-md mx-auto font-sans leading-relaxed">
          Sign in or create your candidate account using Google One-Tap OAuth, Mobile Phone SMS Verification, or Email credentials.
        </p>
      </div>

      {/* Main Login Form Container */}
      <div className="bg-[#090d24] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-lg mx-auto space-y-6">
        {/* Method Selection Tabs */}
        <div className="grid grid-cols-3 gap-1.5 bg-[#060814] p-1.5 rounded-2xl border border-blue-900/40 text-xs font-mono">
          <button
            type="button"
            onClick={() => { setAuthMethod('google'); setOtpSent(false); }}
            className={`py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              authMethod === 'google'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-cyan-900/40'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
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
            className={`py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              authMethod === 'phone'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-cyan-900/40'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4 text-cyan-400" />
            <span>Mobile OTP</span>
          </button>

          <button
            type="button"
            onClick={() => { setAuthMethod('email'); setOtpSent(false); }}
            className={`py-2.5 px-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              authMethod === 'email'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-cyan-900/40'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </button>
        </div>

        {/* Method 1: Google Single Sign-On */}
        {authMethod === 'google' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#060814] border border-blue-900/40 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-950/60 border border-blue-800/40 mx-auto flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>
              <p className="text-[11px] text-neutral-300 font-sans">
                Authenticate with verified Google credentials. Instantly sync your candidate match vector and ATS history.
              </p>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={isGoogleSigningIn}
              className="w-full py-3.5 rounded-2xl bg-white hover:bg-neutral-100 text-black font-extrabold text-xs shadow-2xl flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {isGoogleSigningIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                  <span>Connecting to Google Identity...</span>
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

        {/* Method 2: Phone OTP */}
        {authMethod === 'phone' && (
          <div className="space-y-4 font-mono text-xs">
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-3">
                <div>
                  <label className="text-neutral-300 font-bold block mb-1">Select Country</label>
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#060814] text-white border border-blue-900/40 focus:outline-none focus:border-cyan-400"
                  >
                    <option value="+1">🇺🇸 United States (+1)</option>
                    <option value="+91">🇮🇳 India (+91)</option>
                    <option value="+44">🇬🇧 United Kingdom (+44)</option>
                    <option value="+61">🇦🇺 Australia (+61)</option>
                    <option value="+49">🇩🇪 Germany (+49)</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-300 font-bold block mb-1">Mobile Phone Number</label>
                  <div className="flex items-center gap-2">
                    <span className="p-3 rounded-xl bg-[#060814] text-cyan-400 font-bold border border-blue-900/40">
                      {countryCode}
                    </span>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="5550192834"
                      className="w-full p-3 rounded-xl bg-[#060814] text-white border border-blue-900/40 focus:outline-none focus:border-cyan-400"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Send OTP via SMS</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="text-center space-y-1">
                  <span className="text-xs text-neutral-400">Enter code sent to {countryCode} {phoneNumber}</span>
                  <div className="flex justify-center gap-2 pt-2">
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
                        className="w-10 h-12 text-center text-lg font-bold bg-[#060814] border border-cyan-500/50 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isVerifyingOtp}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isVerifyingOtp ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  <span>Verify Code & Sign In</span>
                </button>
              </form>
            )}
          </div>
        )}

        {/* Method 3: Email & Password */}
        {authMethod === 'email' && (
          <form onSubmit={handleEmailSubmit} className="space-y-3 font-mono text-xs">
            <div>
              <label className="text-neutral-300 font-bold block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#060814] text-white border border-blue-900/40 focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-neutral-300 font-bold block mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#060814] text-white border border-blue-900/40 focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isSignUp ? 'Create AQENIX Account' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-[11px] text-cyan-400 hover:underline"
              >
                {isSignUp ? 'Already registered? Sign In' : "Don't have an account? Sign Up Free"}
              </button>
            </div>
          </form>
        )}

        {/* Quick Back to Landing Page */}
        <div className="pt-2 border-t border-blue-900/40 text-center">
          <button
            onClick={() => onNavigateTab('home')}
            className="text-xs text-neutral-400 hover:text-cyan-400 transition-colors inline-flex items-center gap-1.5"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Back to Public Homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
};
