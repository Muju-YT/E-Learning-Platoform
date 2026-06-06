import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { ThemeToggle } from './ThemeToggle';
import { BookOpen, Menu, X, User, LogOut, LayoutDashboard, Compass, BookOpenCheck, ShieldAlert } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { triggerToast } = useCourses();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    triggerToast("Logged out successfully.", "info");
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  const activeClassName = ({ isActive }) =>
    `text-sm font-semibold transition-colors flex items-center gap-1.5 px-3 py-2 rounded-xl ${
      isActive
        ? 'text-brand-600 bg-brand-50 dark:text-white dark:bg-brand-600'
        : 'text-slate-600 hover:text-slate-900 dark:text-slate-350 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900'
    }`;

  // Helper to resolve landing path based on active user role
  const getDashboardPath = () => {
    if (!user) return '/';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'instructor') return '/instructor';
    return '/dashboard';
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 dark:border-slate-800/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="h-5.5 w-5.5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-xl font-bold tracking-tight text-transparent dark:from-white dark:to-slate-300">
              EduSphere
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={activeClassName}>
              Home
            </NavLink>
            
            <NavLink to="/courses" className={activeClassName}>
              <Compass className="w-4 h-4" />
              Explore Catalog
            </NavLink>

            {user && user.role === 'student' && (
              <>
                <NavLink to="/dashboard" className={activeClassName}>
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </NavLink>
                <NavLink to="/my-courses" className={activeClassName}>
                  <BookOpenCheck className="w-4 h-4" />
                  My Courses
                </NavLink>
              </>
            )}

            {user && user.role === 'instructor' && (
              <NavLink to="/instructor" className={activeClassName}>
                <LayoutDashboard className="w-4 h-4" />
                Instructor Hub
              </NavLink>
            )}

            {user && user.role === 'admin' && (
              <NavLink to="/admin" className={activeClassName}>
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                Admin Panel
              </NavLink>
            )}
          </div>

          {/* Actions & Dropdowns */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 rounded-full border border-slate-200 dark:border-slate-800 p-1 pr-3 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                  aria-label="User Account Menu"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-8.5 w-8.5 rounded-full object-cover shadow-sm bg-slate-100"
                    onError={(e) => {
                      e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`;
                    }}
                  />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-none">
                      {user.name.split(' ')[0]}
                    </p>
                    <p className="text-[10px] text-slate-500 capitalize leading-none mt-0.5 font-bold">
                      {user.role}
                    </p>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)}></div>
                    <div className="absolute right-0 mt-2.5 w-52 origin-top-right rounded-2xl border border-slate-100 bg-white p-2 shadow-xl ring-1 ring-black/5 dark:border-slate-800 dark:bg-slate-900 z-20">
                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-705 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors font-semibold"
                      >
                        <User className="h-4 w-4" />
                        My Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-450 dark:hover:bg-rose-950/30 transition-colors text-left cursor-pointer font-bold"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-500/25 hover:from-brand-500 hover:to-indigo-500 transition-all hover:scale-[1.02]"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl p-2.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-3 animate-slide-in">
          <div className="space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-305 dark:hover:bg-slate-900/50"
            >
              Home
            </Link>
            <Link
              to="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-305 dark:hover:bg-slate-900/50"
            >
              Explore Catalog
            </Link>
            
            {user && user.role === 'student' && (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-305 dark:hover:bg-slate-900/50"
                >
                  Dashboard
                </Link>
                <Link
                  to="/my-courses"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-305 dark:hover:bg-slate-900/50"
                >
                  My Courses
                </Link>
              </>
            )}

            {user && user.role === 'instructor' && (
              <Link
                to="/instructor"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-305 dark:hover:bg-slate-900/50"
              >
                Instructor Hub
              </Link>
            )}

            {user && user.role === 'admin' && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-305 dark:hover:bg-slate-900/50"
              >
                Admin Panel
              </Link>
            )}
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-3 py-1">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-10 w-10 rounded-full object-cover bg-slate-100"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500 font-semibold">{user.email} ({user.role})</p>
                  </div>
                </div>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900/50"
                >
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center rounded-xl px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/20 text-left"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex justify-center rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex justify-center rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
