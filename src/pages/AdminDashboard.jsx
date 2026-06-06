import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { Shield, Users, BookOpen, Star, Trash2, Search, Sparkles, Crown } from 'lucide-react';

export const AdminDashboard = () => {
  const { user: currentUser, users, deleteUser, updateUserRole } = useAuth();
  const { courses, enrollments, triggerToast } = useCourses();

  const [activeTab, setActiveTab] = useState('users'); // users, courses, analytics
  const [searchQuery, setSearchQuery] = useState('');

  if (!currentUser || currentUser.role !== 'admin') return null;

  // Stats calculation
  const totalUsers = users.length;
  const totalCourses = courses.length;
  const totalEnrollments = enrollments.length;
  const avgRating = (courses.reduce((acc, curr) => acc + curr.rating, 0) / totalCourses).toFixed(2);

  const stats = [
    { label: "Total Platform Users", value: totalUsers, icon: <Users className="w-5 h-5 text-brand-600" /> },
    { label: "Catalog Courses", value: totalCourses, icon: <BookOpen className="w-5 h-5 text-indigo-500" /> },
    { label: "Active Enrollments", value: totalEnrollments, icon: <Sparkles className="w-5 h-5 text-emerald-500" /> },
    { label: "Platform Avg. Rating", value: avgRating, icon: <Star className="w-5 h-5 text-amber-500 fill-amber-50 dark:fill-amber-950/10" /> }
  ];

  // User list searching
  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Courses list searching
  const filteredCourses = courses.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRoleChange = (userId, newRole) => {
    if (userId === currentUser.id) {
      triggerToast("You cannot change your own admin role!", "error");
      return;
    }
    updateUserRole(userId, newRole);
    triggerToast("User role updated successfully.", "success");
  };

  const handleDeleteUser = (userId) => {
    if (userId === currentUser.id) {
      triggerToast("You cannot delete your own admin account!", "error");
      return;
    }
    if (confirm("Are you sure you want to permanently delete this user? All their enrollments and sessions will be revoked.")) {
      deleteUser(userId);
      triggerToast("User deleted from database.", "info");
    }
  };

  // Mock analytics growth: Jan: 120, Feb: 200, Mar: 310, Apr: 490, May: 750, Jun: 1100
  const growthData = [
    { month: "Jan", users: 120 },
    { month: "Feb", users: 200 },
    { month: "Mar", users: 310 },
    { month: "Apr", users: 490 },
    { month: "May", users: 750 },
    { month: "Jun", users: 1100 }
  ];

  const width = 500;
  const height = 180;
  const padding = 30;
  const maxVal = 1200;

  const points = growthData.map((d, i) => {
    const x = padding + (i * (width - 2 * padding)) / (growthData.length - 1);
    const y = height - padding - (d.users * (height - 2 * padding)) / maxVal;
    return `${x},${y}`;
  }).join(" ");

  const areaPath = `
    M ${padding},${height - padding} 
    L ${points} 
    L ${width - padding},${height - padding} Z
  `;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white leading-none">
              Admin Control Center
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Manage users database records, inspect course catalogs, and track platform analytics
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl flex items-center justify-between shadow-sm">
              <div>
                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shadow-inner">
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Tab Selection */}
        <div className="border-b border-slate-200 dark:border-slate-800 flex gap-6">
          {[
            { id: 'users', label: 'User Registry Management' },
            { id: 'analytics', label: 'Platform Growth Metrics' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSearchQuery('');
              }}
              className={`pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'border-brand-600 text-slate-900 dark:border-brand-400 dark:text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Active Tab Screen */}
        <div className="py-2">
          
          {/* USERS REGISTRY TABLE */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              
              {/* Search Toolbar */}
              <div className="relative max-w-md">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Search className="h-4.5 w-4.5" />
                </span>
                <input
                  type="text"
                  placeholder="Filter users by name, email, or role..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 shadow-sm"
                />
              </div>

              {/* Table Wrapper */}
              <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-left text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-950 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Role System</th>
                      <th className="px-6 py-4 text-right">Administrative Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-700 dark:text-slate-300">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <img
                            src={u.avatar}
                            alt={u.name}
                            className="w-9 h-9 rounded-full object-cover shadow-sm bg-slate-100"
                            onError={(e) => {
                              e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${u.name}`;
                            }}
                          />
                          <div>
                            <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                              {u.name}
                              {u.role === 'admin' && <Crown className="w-3.5 h-3.5 text-amber-500 fill-current" />}
                            </p>
                            <p className="text-[10px] text-slate-400">@{u.username}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">{u.email}</td>
                        <td className="px-6 py-4">
                          <select
                            value={u.role}
                            onChange={(e) => handleRoleChange(u.id, e.target.value)}
                            disabled={u.id === currentUser.id}
                            className="rounded-xl border border-slate-200 bg-white p-2 text-xs font-bold text-slate-705 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 cursor-pointer disabled:opacity-40"
                            aria-label={`Change role for ${u.name}`}
                          >
                            <option value="student">Student</option>
                            <option value="instructor">Instructor</option>
                            <option value="admin">Administrator</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            disabled={u.id === currentUser.id}
                            className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/25 transition-colors disabled:opacity-30 cursor-pointer"
                            aria-label={`Delete user ${u.name}`}
                          >
                            <Trash2 className="w-4.5 h-4.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GROWTH ANALYTICS METRICS */}
          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Line Chart */}
              <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Monthly User Growth</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500">Platform registration metrics over past 6 months</p>
                </div>

                <div className="w-full overflow-hidden">
                  <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
                    <defs>
                      <linearGradient id="adminChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Grid Lines */}
                    {[0, 300, 600, 900, 1200].map((val, idx) => {
                      const y = height - padding - (val * (height - 2 * padding)) / maxVal;
                      return (
                        <g key={idx}>
                          <line
                            x1={padding}
                            y1={y}
                            x2={width - padding}
                            y2={y}
                            className="stroke-slate-100 dark:stroke-slate-800"
                            strokeWidth="1"
                          />
                          <text
                            x={padding - 8}
                            y={y + 4}
                            className="fill-slate-400 text-[10px] text-right font-medium"
                            textAnchor="end"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    {/* Gradient Area Fill */}
                    <path d={areaPath} fill="url(#adminChartGrad)" />

                    {/* Connection Line */}
                    <polyline
                      fill="none"
                      stroke="#4f46e5"
                      strokeWidth="3.5"
                      points={points}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Data Points */}
                    {growthData.map((d, i) => {
                      const x = padding + (i * (width - 2 * padding)) / (growthData.length - 1);
                      const y = height - padding - (d.users * (height - 2 * padding)) / maxVal;
                      return (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="4.5"
                          className="fill-white stroke-indigo-650 stroke-3 dark:fill-slate-900"
                        />
                      );
                    })}

                    {/* X Axis Labels */}
                    {growthData.map((d, i) => {
                      const x = padding + (i * (width - 2 * padding)) / (growthData.length - 1);
                      return (
                        <text
                          key={i}
                          x={x}
                          y={height - padding + 16}
                          className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold text-center"
                          textAnchor="middle"
                        >
                          {d.month}
                        </text>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Quick Info Box */}
              <div className="lg:col-span-1 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Database Verification status</h3>
                <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Database Driver</span>
                    <span className="font-mono text-emerald-500 font-bold">LocalStorage (Persisted)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Hashing Algorithm</span>
                    <span className="font-mono text-slate-800 dark:text-slate-200">SHA-256 (WebCrypto)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Token Format</span>
                    <span className="font-mono text-slate-800 dark:text-slate-200">JWT (Base64 simulated)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Expiry Duration</span>
                    <span className="font-mono text-slate-800 dark:text-slate-200">24 Hours (Secure)</span>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
