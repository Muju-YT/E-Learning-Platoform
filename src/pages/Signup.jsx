import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { User, Mail, Lock, UserPlus, GraduationCap, Presentation, ShieldAlert } from 'lucide-react';

export const Signup = () => {
  const { signup } = useAuth();
  const { triggerToast } = useCourses();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student'); // 'student', 'instructor', 'admin'
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!name.trim() || !username.trim() || !email.trim() || !password.trim()) {
      setValidationError("Please fill in all fields.");
      triggerToast("Please fill in all fields.", "warning");
      return;
    }

    // Client-side validations
    if (username.length < 3) {
      setValidationError("Username must be at least 3 characters.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setValidationError("Invalid email format.");
      return;
    }

    if (password.length < 8) {
      setValidationError("Password must be at least 8 characters long.");
      return;
    }

    setLoading(true);
    try {
      const res = await signup(name.trim(), username.trim(), email.trim(), password.trim(), role);
      if (res.success) {
        triggerToast("Account created successfully!", "success");
        if (role === 'admin') {
          navigate('/admin', { replace: true });
        } else if (role === 'instructor') {
          navigate('/instructor', { replace: true });
        } else {
          navigate('/dashboard', { replace: true });
        }
      } else {
        setValidationError(res.error || "Failed to create account.");
        triggerToast(res.error || "Failed to create account.", "error");
      }
    } catch (err) {
      setValidationError("An error occurred during sign up.");
      triggerToast("An error occurred during sign up.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-16 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* Background Graphic Blobs */}
      <div className="absolute top-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-900/10"></div>
      <div className="absolute bottom-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-900/10"></div>

      <div className="glass w-full max-w-lg rounded-3xl p-8 shadow-xl dark:border-slate-800">
        
        {/* Title Header */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-md">
            <UserPlus className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Create an Account
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Join the EduSphere global learning community
          </p>
        </div>

        {/* Local Validation Error Banner */}
        {validationError && (
          <div className="mt-4 flex items-center gap-2.5 p-3 rounded-2xl bg-rose-50 border border-rose-200/50 text-rose-600 text-xs font-bold dark:bg-rose-950/20 dark:border-rose-900/30 dark:text-rose-450 animate-slide-in">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          
          {/* Name */}
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Full Name
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <User className="h-5 w-5" />
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
              />
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Username
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <User className="h-5 w-5" />
              </span>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="johndoe"
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Email Address
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Mail className="h-5 w-5" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Password
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Lock className="h-5 w-5" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
              />
            </div>
          </div>

          {/* Role Selection Cards */}
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Select Your Profile Role
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              
              {/* Student Option Card */}
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  role === 'student'
                    ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20 text-brand-650 dark:text-brand-400 ring-2 ring-brand-500/20 shadow-md'
                    : 'border-slate-200 hover:bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:hover:bg-slate-900'
                }`}
              >
                <GraduationCap className={`w-7 h-7 ${role === 'student' ? 'text-brand-500' : 'text-slate-400'}`} />
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">Student</p>
                  <p className="text-[8px] text-slate-400 mt-0.5 leading-tight">Learn & get certified</p>
                </div>
              </button>

              {/* Instructor Option Card */}
              <button
                type="button"
                onClick={() => setRole('instructor')}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  role === 'instructor'
                    ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20 text-brand-655 dark:text-brand-400 ring-2 ring-brand-500/20 shadow-md'
                    : 'border-slate-200 hover:bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:hover:bg-slate-900'
                }`}
              >
                <Presentation className={`w-7 h-7 ${role === 'instructor' ? 'text-brand-500' : 'text-slate-400'}`} />
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">Instructor</p>
                  <p className="text-[8px] text-slate-400 mt-0.5 leading-tight">Publish syllabi & teach</p>
                </div>
              </button>

              {/* Admin Option Card */}
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  role === 'admin'
                    ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20 text-brand-655 dark:text-brand-400 ring-2 ring-brand-500/20 shadow-md'
                    : 'border-slate-200 hover:bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:hover:bg-slate-900'
                }`}
              >
                <User className={`w-7 h-7 ${role === 'admin' ? 'text-brand-500' : 'text-slate-400'}`} />
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">Admin</p>
                  <p className="text-[8px] text-slate-400 mt-0.5 leading-tight">Manage database logs</p>
                </div>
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
              'Create Free Account'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-brand-600 hover:underline dark:text-brand-400">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
