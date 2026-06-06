import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { Star, Clock, BookOpen, ChevronRight, User, Award, ShieldAlert, Cpu, Smartphone, GitBranch, Code } from 'lucide-react';

// Maps string name to Lucide components
const iconMap = {
  Code,
  Cloud: BookOpen, // fallback
  GitBranch,
  Smartphone,
  Cpu,
  ShieldAlert,
  BookOpen
};

export const CourseCard = ({ course }) => {
  const { user } = useAuth();
  const { enrollInCourse, isEnrolled, getCourseProgressDetails } = useCourses();
  const navigate = useNavigate();

  const enrolled = user ? isEnrolled(user.id, course.id) : false;
  const progressDetails = user ? getCourseProgressDetails(user.id, course.id) : null;

  const IconComponent = iconMap[course.icon] || BookOpen;

  const handleEnroll = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    enrollInCourse(user.id, course.id);
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Advanced':
        return 'text-rose-600 bg-rose-50 border-rose-200 dark:text-rose-400 dark:bg-rose-950/30 dark:border-rose-900/50';
      case 'Intermediate':
        return 'text-amber-600 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950/30 dark:border-amber-900/50';
      case 'Beginner':
      default:
        return 'text-emerald-600 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-950/30 dark:border-emerald-900/50';
    }
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800/80 dark:bg-slate-900">
      
      {/* Dynamic Banner Header */}
      <Link to={`/course/${course.id}`} className="relative block h-44 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-tr ${course.gradient} opacity-90 transition-transform duration-500 group-hover:scale-105`}></div>
        
        {/* Subtle grid lines background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
        
        {/* Banner Content */}
        <div className="absolute inset-0 flex flex-col justify-between p-5">
          <div className="flex justify-between items-start">
            <span className="rounded-xl bg-white/20 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              {course.category}
            </span>
            <span className={`rounded-xl border px-3 py-1 text-xs font-medium backdrop-blur-md ${getDifficultyColor(course.level)}`}>
              {course.level}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/25 text-white backdrop-blur-sm shadow-inner">
              <IconComponent className="h-6 w-6" />
            </div>
            <div className="text-white">
              <p className="text-xs text-white/70 leading-none">Instructor</p>
              <p className="text-sm font-bold truncate leading-none mt-1 max-w-[180px]">{course.instructor}</p>
            </div>
          </div>
        </div>
      </Link>

      {/* Card Content Body */}
      <div className="flex flex-1 flex-col p-5">
        <Link to={`/course/${course.id}`}>
          <h3 className="text-lg font-bold text-slate-800 hover:text-brand-600 dark:text-slate-100 dark:hover:text-brand-400 transition-colors line-clamp-1">
            {course.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* Rating Metrics */}
        <div className="mt-4 flex items-center gap-1.5 text-sm">
          <div className="flex items-center text-amber-400">
            <Star className="h-4.5 w-4.5 fill-current" />
          </div>
          <span className="font-bold text-slate-700 dark:text-slate-200">{course.rating}</span>
          <span className="text-slate-400 dark:text-slate-500">
            ({course.students.toLocaleString()} students)
          </span>
        </div>

        {/* Lesson Count & Duration Row */}
        <div className="mt-4 flex items-center gap-4 text-xs font-medium text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-4">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {course.duration}
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4" />
            {course.lessons.length} lessons
          </div>
        </div>

        {/* Enrolled Progress vs Action Buttons */}
        <div className="mt-6 pt-2">
          {enrolled ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-500 dark:text-slate-400">Learning Progress</span>
                <span className="text-brand-600 dark:text-brand-400">{progressDetails?.percent || 0}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-indigo-500 transition-all duration-500"
                  style={{ width: `${progressDetails?.percent || 0}%` }}
                ></div>
              </div>
              <Link
                to={`/learn/${course.id}`}
                className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/20 dark:hover:bg-brand-950/30 text-brand-600 dark:text-brand-400 py-2.5 text-sm font-bold transition-colors cursor-pointer"
              >
                Continue Learning
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Link
                to={`/course/${course.id}`}
                className="flex items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-700 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Details
              </Link>
              <button
                onClick={handleEnroll}
                className="rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 py-2.5 text-sm font-bold text-white shadow-sm hover:from-brand-500 hover:to-indigo-500 transition-all cursor-pointer hover:scale-[1.02]"
              >
                Enroll Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
