import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { CourseCard } from '../components/CourseCard';
import { BookOpen, Compass } from 'lucide-react';

export const MyCourses = () => {
  const { user } = useAuth();
  const { courses, enrollments } = useCourses();

  if (!user) return null;

  // Filter enrolled courses
  const studentEnrollments = enrollments.filter(e => e.userId === user.id);
  const enrolledCourses = courses.filter(c => studentEnrollments.some(se => se.courseId === c.id));

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white leading-none">
              My Learning Path
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Resume your lessons and view certification progress
            </p>
          </div>
        </div>

        {/* Enrolled Courses Grid */}
        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enrolledCourses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-4 max-w-xl mx-auto">
            <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No enrolled courses yet</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Master Full Stack Development, Cloud Computing, AI, or Cyber Security by subscribing to our paths.
            </p>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold px-5 py-3 shadow transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              Browse Courses Catalog
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default MyCourses;
