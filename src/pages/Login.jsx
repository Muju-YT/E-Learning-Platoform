import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles } from 'lucide-react';

export const Login = () => {
  const { login } = useAuth();
  const { triggerToast } = useCourses();
  const navigate = useNavigate();
  const location = useLocation();

  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Get redirection path or fallback to role-based default
  const from = location.state?.from?.pathname || null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!emailOrUsername.trim() || !password.trim()) {
      triggerToast("Please fill in all fields.", "warning");
      return;
    }

    setLoading(true);
    try {
      const res = await login(emailOrUsername.trim(), password.trim());
      if (res.success) {
        triggerToast("Welcome back.", "success");
        // Redirect logic
        if (from) {
          navigate(from, { replace: true });
        } else {
          const role = res.user.role;
          if (role === 'admin') {
            navigate('/admin', { replace: true });
          } else if (role === 'instructor') {
            navigate('/instructor', { replace: true });
          } else {
            navigate('/dashboard', { replace: true });
          }
        }
      } else {
        triggerToast(res.error || "Invalid login credentials.", "error");
      }
    } catch (err) {
      triggerToast("An error occurred during sign in.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Helper for quick testing
  const handleQuickLogin = (role) => {
    if (role === 'student') {
      setEmailOrUsername('student');
      setPassword('password');
    } else if (role === 'instructor') {
      setEmailOrUsername('instructor');
      setPassword('password');
    } else {
      setEmailOrUsername('admin');
      setPassword('password');
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-16 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* Background Graphic Blobs */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-900/10"></div>
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-900/10"></div>

      <div className="glass w-full max-w-md rounded-3xl p-8 shadow-xl dark:border-slate-800">
        
        {/* Title Header */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-md">
            <LogIn className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome Back
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sign in to resume your learning track
          </p>
        </div>

        {/* Quick Credentials Presets Panel */}
        <div className="mt-6 rounded-2xl bg-slate-100/80 p-4.5 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/40">
          <div className="flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Quick Demo Login
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('student')}
              className="rounded-xl bg-white px-3 py-2 text-[10px] font-semibold text-slate-700 shadow-sm border border-slate-200/40 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-900 transition-colors cursor-pointer"
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('instructor')}
              className="rounded-xl bg-white px-3 py-2 text-[10px] font-semibold text-slate-700 shadow-sm border border-slate-200/40 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-900 transition-colors cursor-pointer"
            >
              Instructor
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('admin')}
              className="rounded-xl bg-white px-3 py-2 text-[10px] font-semibold text-slate-700 shadow-sm border border-slate-200/40 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-900 transition-colors cursor-pointer"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Email or Username
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Mail className="h-5 w-5" />
              </span>
              <input
                type="text"
                required
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                placeholder="you@example.com or student"
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Password
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Lock className="h-5 w-5" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-10 pr-10 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
                aria-label="Toggle Password Visibility"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 py-3 text-sm font-bold text-white shadow-md shadow-brand-500/20 hover:from-brand-500 hover:to-indigo-500 transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
            ) : (
              <>
                Sign In
                <Sparkles className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          New to EduSphere?{' '}
          <Link to="/signup" className="font-bold text-brand-600 hover:underline dark:text-brand-400">
            Create an account
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
