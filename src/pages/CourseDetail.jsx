import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { ArrowLeft, Clock, BookOpen, Award, Star, User, MessageSquare, Send, CheckCircle } from 'lucide-react';

export const CourseDetail = () => {
  const { courseId } = useParams();
  const { user } = useAuth();
  const { courses, enrollInCourse, isEnrolled, getCourseProgressDetails, recordRecentlyViewed, reviews, addReview } = useCourses();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('syllabus'); // syllabus, instructor, reviews
  const [userRating, setUserRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const course = courses.find((c) => c.id === courseId);

  // Record recently viewed when course detail is mounted
  useEffect(() => {
    if (user && course) {
      recordRecentlyViewed(user.id, course.id);
    }
  }, [user, course]);

  if (!course) {
    return (
      <div className="flex h-[calc(100vh-4rem)] flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Course Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">The course you are looking for does not exist.</p>
        <Link to="/courses" className="mt-5 rounded-2xl bg-brand-600 px-5 py-2.5 text-xs font-bold text-white">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const enrolled = user ? isEnrolled(user.id, course.id) : false;
  const progressDetails = user ? getCourseProgressDetails(user.id, course.id) : null;
  const courseReviews = reviews[course.id] || [];

  const handleEnrollClick = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    enrollInCourse(user.id, course.id);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (!reviewText.trim()) return;

    addReview(course.id, user.id, user.name, userRating, reviewText.trim());
    setReviewText('');
    setUserRating(5);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          to="/courses"
          className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses Catalog
        </Link>

        {/* Layout Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column (Left) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Header info card */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap gap-2.5 items-center">
                <span className="rounded-xl bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
                  {course.category}
                </span>
                <span className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {course.level}
                </span>
              </div>

              <h1 className="mt-4 text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {course.title}
              </h1>
              
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {course.description}
              </p>

              {/* Stats row */}
              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-slate-400 dark:text-slate-500 font-medium">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-slate-700 dark:text-slate-200 text-sm">{course.rating}</span>
                  <span>({courseReviews.length} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {course.lessons.length} lessons
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration} total duration
                </div>
              </div>
            </div>

            {/* Content Tabs Navigation */}
            <div className="border-b border-slate-200 dark:border-slate-800 flex gap-6">
              {[
                { id: 'syllabus', label: 'Syllabus Modules' },
                { id: 'instructor', label: 'Instructor Bio' },
                { id: 'reviews', label: `Student Reviews (${courseReviews.length})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-brand-650 text-slate-900 dark:border-brand-450 dark:text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Panes */}
            <div className="py-2">
              
              {/* SYLLABUS ACCORDION TAB */}
              {activeTab === 'syllabus' && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Course Outline</h3>
                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm divide-y divide-slate-100 dark:divide-slate-800">
                    {course.lessons.map((lesson, idx) => (
                      <div key={lesson.id} className="p-4.5 flex justify-between items-center hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                        <div className="flex items-start gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-500">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{lesson.title}</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Lesson Module</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold">{lesson.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* INSTRUCTOR BIO TAB */}
              {activeTab === 'instructor' && (
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col sm:flex-row gap-5 items-start">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-brand-650 to-indigo-650 flex items-center justify-center text-white shrink-0 shadow">
                    <User className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{course.instructor}</h3>
                    <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-0.5">{course.instructorTitle || 'Platform Expert Instructor'}</p>
                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {course.instructorBio || 'An expert software educator with extensive experience teaching computing, system deployment architectures, and network protocols.'}
                    </p>
                  </div>
                </div>
              )}

              {/* REVIEWS TAB */}
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {/* Reviews Form */}
                  <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Write a Course Review</h3>
                    
                    <form onSubmit={handleReviewSubmit} className="space-y-4.5">
                      
                      {/* Rating selection (Stars UI) */}
                      <div>
                        <span className="text-xs font-semibold text-slate-400">Select Rating Score</span>
                        <div className="mt-1 flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setUserRating(star)}
                              className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                              aria-label={`Rate ${star} Stars`}
                            >
                              <Star className={`w-6 h-6 ${star <= userRating ? 'fill-current' : 'text-slate-200 dark:text-slate-750'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Comment text */}
                      <div className="relative">
                        <textarea
                          placeholder={user ? "Share your experience with this syllabus..." : "Please sign in to write reviews"}
                          required
                          disabled={!user}
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          rows="3"
                          className="w-full rounded-2xl border border-slate-200 bg-white p-4 pr-12 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 disabled:opacity-50"
                        />
                        <button
                          type="submit"
                          disabled={!user || !reviewText.trim()}
                          className="absolute bottom-4 right-4 rounded-xl bg-slate-900 hover:bg-slate-800 p-2 text-white dark:bg-brand-600 dark:hover:bg-brand-500 transition-colors disabled:opacity-40 cursor-pointer"
                          aria-label="Submit Review"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Reviews List */}
                  <div className="space-y-4">
                    {courseReviews.length > 0 ? (
                      courseReviews.map((rev) => (
                        <div key={rev.id} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{rev.userName}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5">{new Date(rev.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div className="flex text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-slate-200 dark:text-slate-750'}`} />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                            {rev.comment}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center p-8 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                        <MessageSquare className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
                        <h4 className="mt-2.5 text-sm font-bold text-slate-700 dark:text-slate-300">No reviews yet</h4>
                        <p className="text-xs text-slate-400 mt-1">Be the first to share your learning feedback!</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Action Card Column (Right Side) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-md dark:border-slate-800 dark:bg-slate-900">
              
              {/* Gradient Banner illustration */}
              <div className={`h-36 bg-gradient-to-tr ${course.gradient} flex items-center justify-center p-6 text-white`}>
                <div className="text-center">
                  <p className="text-[11px] uppercase tracking-widest font-bold text-white/70">EduSphere Track</p>
                  <p className="text-lg font-extrabold truncate max-w-[200px] mt-1">{course.category}</p>
                </div>
              </div>

              {/* Action Body */}
              <div className="p-6 space-y-6">
                
                {enrolled ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-slate-1000 dark:text-slate-400">Course Progress</span>
                      <span className="text-brand-600 dark:text-brand-400">{progressDetails?.percent || 0}% Completed</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-brand-600 to-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${progressDetails?.percent || 0}%` }}
                      ></div>
                    </div>
                    <Link
                      to={`/learn/${course.id}`}
                      className="flex w-full items-center justify-center rounded-2xl bg-brand-600 hover:bg-brand-500 text-white py-3 text-sm font-bold shadow-md shadow-brand-500/25 transition-all cursor-pointer hover:scale-[1.02]"
                    >
                      Go to Study Workspace
                    </Link>
                  </div>
                ) : (
                  <button
                    onClick={handleEnrollClick}
                    className="flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-md shadow-brand-500/20 hover:from-brand-500 hover:to-indigo-500 transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    Enroll Now (Free)
                  </button>
                )}

                {/* Bullet pointers */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">This specialization includes:</p>
                  <ul className="space-y-2">
                    {[
                      { icon: <Clock className="w-4 h-4 text-emerald-500 shrink-0" />, text: `${course.duration} of lessons` },
                      { icon: <BookOpen className="w-4 h-4 text-emerald-500 shrink-0" />, text: `${course.lessons.length} structured modules` },
                      { icon: <Award className="w-4 h-4 text-emerald-500 shrink-0" />, text: "Graduation certificate" },
                      { icon: <Clock className="w-4 h-4 text-emerald-500 shrink-0" />, text: "Self-paced study & offline access" }
                    ].map((bullet, idx) => (
                      <li key={idx} className="flex gap-2.5 items-center text-xs text-slate-500 dark:text-slate-400">
                        {bullet.icon}
                        {bullet.text}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CourseDetail;
