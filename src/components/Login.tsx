import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layout, Mail, Lock, ArrowRight, Github, Loader2 } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-[url('/background.png')] bg-cover bg-center bg-fixed font-sans selection:bg-blue-100">
      {/* Left Column: Branding / Visuals */}
      <div className="hidden lg:flex w-1/2 relative bg-blue-900 overflow-hidden items-center justify-center">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-emerald-900 opacity-90 z-0" />
        
        {/* Decorative Floating Blobs */}
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 z-0"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 z-0"
        />

        <div className="relative z-10 max-w-xl text-center px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-24 h-24 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl overflow-hidden p-2">
              <img src="/logo.png" alt="InvestorsMansion Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              AI-Driven Insights for the Modern Investor
            </h1>
            <p className="text-lg text-blue-100/80 mb-12">
              Join InvestorsMansion to unlock personalized portfolio recommendations, real-time market data, and advanced risk assessment models.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex items-center justify-center space-x-4"
          >
            <div className="flex -space-x-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`w-10 h-10 rounded-full border-2 border-blue-900 bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg`}>
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-white/40 to-transparent" />
                </div>
              ))}
            </div>
            <div className="text-sm font-medium text-blue-100/90 text-left">
              Join 10,000+ investors <br />
              <span className="text-emerald-400 font-semibold tracking-wide uppercase text-xs">Transforming their wealth</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Column: Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-md space-y-8 bg-white/90 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/50"
        >
          <div className="text-center">
            {/* Mobile Logo */}
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 lg:hidden shadow-lg overflow-hidden p-1">
              <img src="/logo.png" alt="InvestorsMansion Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Welcome back</h2>
            <p className="text-slate-500 text-sm">Please enter your details to access your dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 mt-8">
            <div className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-11 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all duration-200 bg-slate-50/50 hover:bg-slate-50"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-slate-700" htmlFor="password">
                    Password
                  </label>
                  <a href="#" className="text-sm font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-11 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all duration-200 bg-slate-50/50 hover:bg-slate-50"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded cursor-pointer transition-colors"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer select-none">
                  Remember me for 30 days
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-md text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-all duration-200 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to InvestorsMansion
                  <ArrowRight className="w-5 h-5 ml-1" />
                </>
              )}
            </button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-slate-500 font-medium">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="w-full inline-flex justify-center flex-col items-center py-3 border border-slate-200 rounded-xl bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 shadow-sm"
              >
                <Github className="w-5 h-5 mb-1 text-slate-900" />
                GitHub
              </button>
              <button
                type="button"
                className="w-full inline-flex justify-center flex-col items-center py-3 border border-slate-200 rounded-xl bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 shadow-sm"
              >
                <div className="w-5 h-5 mb-1 flex items-center justify-center bg-blue-600 text-white rounded font-bold text-xs">G</div>
                Google
              </button>
            </div>
            
            <p className="mt-8 text-center text-sm text-slate-500">
              Don't have an account?{' '}
              <a href="#" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                Sign up for free
              </a>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
