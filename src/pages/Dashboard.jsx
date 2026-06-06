import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { CourseCard } from '../components/CourseCard';
import { BookOpen, Award, Flame, Play, Clock, Trophy, BookOpenCheck, ChevronRight } from 'lucide-react';

export const Dashboard = () => {
  const { user } = useAuth();
  const { courses, enrollments, getCourseProgressDetails, recentlyViewed } = useCourses();

  if (!user) return null;

  // Filter enrolled courses
  const studentEnrollments = enrollments.filter(e => e.userId === user.id);
  const enrolledCourses = courses.filter(c => studentEnrollments.some(se => se.courseId === c.id));

  // Calculate stats
  const totalEnrolled = enrolledCourses.length;
  let totalLessonsCompleted = 0;
  let totalPercentSum = 0;

  enrolledCourses.forEach(c => {
    const progressDetails = getCourseProgressDetails(user.id, c.id);
    totalLessonsCompleted += progressDetails.completed;
    totalPercentSum += progressDetails.percent;
  });

  const averageProgress = totalEnrolled > 0 ? Math.round(totalPercentSum / totalEnrolled) : 0;

  // Find course to "Continue Learning" (enrolled, progress < 100%, highest progress first)
  const continueCourse = enrolledCourses
    .map(c => ({ course: c, progress: getCourseProgressDetails(user.id, c.id) }))
    .filter(item => item.progress.percent < 100)
    .sort((a, b) => b.progress.percent - a.progress.percent)[0]?.course;

  // Suggested courses (any course student hasn't enrolled in yet)
  const suggestedCourses = courses
    .filter(c => !enrolledCourses.some(ec => ec.id === c.id))
    .slice(0, 3);

  // Recently Viewed courses
  const userRecentIds = recentlyViewed[user.id] || [];
  const recentlyViewedCourses = courses.filter(c => userRecentIds.includes(c.id)).slice(0, 2);

  // Mock Leaderboard Data
  const leaderboard = [
    { rank: 1, name: "David K. (Instructor)", lessons: 42, active: true },
    { rank: 2, name: "Alex Johnson (You)", lessons: totalLessonsCompleted, active: true, highlighted: true },
    { rank: 3, name: "Maria Rostova", lessons: 18, active: true },
    { rank: 4, name: "Chen Wei", lessons: 15, active: true },
    { rank: 5, name: "Samantha V.", lessons: 12, active: false }
  ].sort((a, b) => b.lessons - a.lessons).map((item, idx) => ({ ...item, rank: idx + 1 }));

  // Custom SVG line chart coordinates for "Hours Spent Learning This Week"
  // Values: Mon: 1.5h, Tue: 3h, Wed: 2h, Thu: 4h, Fri: 3.5h, Sat: 1h, Sun: 2.5h
  const weeklyData = [
    { day: "Mon", hours: 1.5 },
    { day: "Tue", hours: 3 },
    { day: "Wed", hours: 2 },
    { day: "Thu", hours: 4.5 },
    { day: "Fri", hours: 3 },
    { day: "Sat", hours: 1.2 },
    { day: "Sun", hours: 2.8 }
  ];

  // SVG parameters
  const width = 500;
  const height = 200;
  const padding = 30;
  
  // Map points to SVG coordinates
  const maxVal = 5; // Max 5 hours
  const points = weeklyData.map((d, i) => {
    const x = padding + (i * (width - 2 * padding)) / (weeklyData.length - 1);
    const y = height - padding - (d.hours * (height - 2 * padding)) / maxVal;
    return `${x},${y}`;
  }).join(" ");

  // Path string for SVG filling area
  const areaPath = `
    M ${padding},${height - padding} 
    L ${points} 
    L ${width - padding},${height - padding} Z
  `;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome Greeting Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Welcome back, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              You have completed {totalLessonsCompleted} modules this week. Keep up the streak!
            </p>
          </div>
          <div className="flex items-center gap-2.5 bg-amber-50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 px-4 py-2 rounded-2xl">
            <Flame className="w-5 h-5 text-amber-500 fill-current animate-bounce" />
            <span className="text-sm font-extrabold text-amber-700 dark:text-amber-400">4 Day Streak</span>
          </div>
        </div>

        {/* Statistics Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Enrolled Specializations", value: totalEnrolled, icon: <BookOpen className="w-5 h-5 text-brand-600" /> },
            { label: "Completed Modules", value: totalLessonsCompleted, icon: <BookOpenCheck className="w-5 h-5 text-emerald-500" /> },
            { label: "Avg. Progress Rate", value: `${averageProgress}%`, icon: <Award className="w-5 h-5 text-indigo-500" /> },
            { label: "Achievements & Badges", value: user.badges?.length || 0, icon: <Trophy className="w-5 h-5 text-amber-500" /> }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-5 rounded-3xl flex items-center justify-between shadow-sm">
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">{stat.label}</p>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shadow-inner">
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard Grid Center */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Workspace (Left/2 Cols) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Continue Learning Banner */}
            {continueCourse && (
              <div className="rounded-3xl bg-gradient-to-r from-brand-655 to-indigo-650 p-6 text-white shadow-md relative overflow-hidden flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.08)_0%,transparent_80%)]"></div>
                <div className="space-y-2 relative">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Continue Learning</span>
                  <h3 className="text-xl font-extrabold truncate max-w-[320px]">{continueCourse.title}</h3>
                  <p className="text-xs text-brand-100 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    Next lesson: {continueCourse.lessons[getCourseProgressDetails(user.id, continueCourse.id).completed]?.title || "Resume Syllabus"}
                  </p>
                </div>
                <Link
                  to={`/learn/${continueCourse.id}`}
                  className="rounded-2xl bg-white hover:bg-slate-50 text-brand-700 px-5.5 py-3 text-xs font-extrabold shadow-sm transition-all hover:scale-105 shrink-0 flex items-center gap-1.5 cursor-pointer relative"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Jump back in
                </Link>
              </div>
            )}

            {/* Custom SVG Learning Chart */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Hours Spent Learning</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">Weekly activity dashboard logs</p>
              </div>

              {/* Dynamic SVG Drawing */}
              <div className="w-full overflow-hidden">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  {[0, 1.25, 2.5, 3.75, 5].map((val, idx) => {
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
                          {val}h
                        </text>
                      </g>
                    );
                  })}

                  {/* Gradient Area Fill */}
                  <path d={areaPath} fill="url(#chartGrad)" />

                  {/* Connection Line */}
                  <polyline
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3.5"
                    points={points}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Data Points */}
                  {weeklyData.map((d, i) => {
                    const x = padding + (i * (width - 2 * padding)) / (weeklyData.length - 1);
                    const y = height - padding - (d.hours * (height - 2 * padding)) / maxVal;
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="4.5"
                        className="fill-white stroke-brand-600 stroke-3 dark:fill-slate-900"
                      />
                    );
                  })}

                  {/* X Axis Labels */}
                  {weeklyData.map((d, i) => {
                    const x = padding + (i * (width - 2 * padding)) / (weeklyData.length - 1);
                    return (
                      <text
                        key={i}
                        x={x}
                        y={height - padding + 16}
                        className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold text-center"
                        textAnchor="middle"
                      >
                        {d.day}
                      </text>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Enrolled Courses Grid list */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Active Enrollments</h3>
              {enrolledCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {enrolledCourses.map((c) => (
                    <CourseCard key={c.id} course={c} />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-4">
                  <BookOpen className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">You aren't enrolled in any courses yet</h4>
                    <p className="text-xs text-slate-400 mt-1">Start browsing our catalog to begin your certification track!</p>
                  </div>
                  <Link
                    to="/courses"
                    className="inline-block rounded-xl bg-brand-650 hover:bg-brand-500 text-white text-xs font-bold px-4 py-2"
                  >
                    Explore Catalog
                  </Link>
                </div>
              )}
            </div>

          </div>

          {/* Right Column (Sidebar metrics/leaderboards) (1 Col) */}
          <div className="space-y-8">
            
            {/* Gamification Leaderboard Widget */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500 fill-amber-50 dark:fill-amber-950/10" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Syllabus Leaderboard</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Rank based on completed lessons</p>
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {leaderboard.map((student) => (
                  <div
                    key={student.rank}
                    className={`py-3 flex items-center justify-between text-xs ${
                      student.highlighted ? 'font-bold bg-brand-50/50 dark:bg-brand-950/20 px-2 rounded-xl -mx-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className={`w-5 text-center font-bold ${
                        student.rank === 1 ? 'text-amber-500 text-sm' : student.rank === 2 ? 'text-slate-400' : 'text-slate-400'
                      }`}>
                        {student.rank === 1 ? "🥇" : student.rank}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">{student.name}</span>
                    </div>
                    <span className="text-slate-400 dark:text-slate-500 font-semibold">{student.lessons} modules</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Tracks Widget */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Suggested Specializations</h3>
              <div className="space-y-4">
                {suggestedCourses.length > 0 ? (
                  suggestedCourses.map((c) => (
                    <Link
                      key={c.id}
                      to={`/course/${c.id}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${c.gradient} text-white flex items-center justify-center shrink-0`}>
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-brand-650 transition-colors truncate">
                          {c.title}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{c.category} • {c.level}</p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">You've unlocked all specializations!</p>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
