import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { ArrowLeft, CheckCircle2, Circle, Play, Notebook, FileText, ChevronRight, Menu, Sparkles, Save, BookOpen } from 'lucide-react';

export const CourseLearn = () => {
  const { courseId } = useParams();
  const { user } = useAuth();
  const { courses, progress, toggleLessonCompletion, getCourseProgressDetails, triggerToast } = useCourses();
  const navigate = useNavigate();

  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // overview, notes, resources
  const [noteContent, setNoteContent] = useState('');
  const [celebrated, setCelebrated] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const course = courses.find((c) => c.id === courseId);

  // Load custom saved notes from local storage
  useEffect(() => {
    if (user && course) {
      const storedNotes = localStorage.getItem(`el_notes_${user.id}_${course.id}`);
      setNoteContent(storedNotes || '');
    }
  }, [user, course]);

  if (!course) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Course Not Found</h2>
          <Link to="/dashboard" className="mt-4 inline-block rounded-xl bg-brand-655 px-4 py-2 text-sm text-white">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const progressDetails = user ? getCourseProgressDetails(user.id, course.id) : { completed: 0, total: 0, percent: 0, completedIds: [] };
  const currentLesson = course.lessons[activeLessonIdx] || course.lessons[0];

  // Establish initial check state on mount (avoids firing celebration popup on page reload)
  useEffect(() => {
    if (progressDetails.total > 0 && !initialized) {
      if (progressDetails.percent === 100) {
        setCelebrated(true); 
      }
      setInitialized(true);
    }
  }, [progressDetails.percent, progressDetails.total, initialized]);

  // Trigger celebration when progress transitioning to 100% complete
  useEffect(() => {
    if (initialized) {
      if (progressDetails.percent === 100 && !celebrated) {
        setShowCelebration(true);
        setCelebrated(true);
      } else if (progressDetails.percent < 100 && celebrated) {
        setCelebrated(false);
      }
    }
  }, [progressDetails.percent, celebrated, initialized]);

  const handleToggleCompletion = (lessonId) => {
    if (!user) return;
    toggleLessonCompletion(user.id, course.id, lessonId);
  };

  const handleSaveNotes = () => {
    if (!user) return;
    localStorage.setItem(`el_notes_${user.id}_${course.id}`, noteContent);
    triggerToast("Notes saved successfully!", "success");
  };

  const handleNextLesson = () => {
    if (activeLessonIdx < course.lessons.length - 1) {
      setActiveLessonIdx(prev => prev + 1);
    }
  };

  const handlePrevLesson = () => {
    if (activeLessonIdx > 0) {
      setActiveLessonIdx(prev => prev - 1);
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 overflow-hidden relative">
      
      {/* LEFT COLUMN: Main Video Player & Tabs */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        
        {/* Top Navbar Workspace Controls */}
        <div className="h-14 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 px-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
              aria-label="Back to Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="hidden sm:block">
              <h2 className="text-sm font-bold text-slate-800 dark:text-white truncate max-w-[280px]">
                {course.title}
              </h2>
              <p className="text-[10px] text-slate-400 dark:text-slate-350 font-semibold mt-0.5">
                Module {activeLessonIdx + 1}: {currentLesson?.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevLesson}
              disabled={activeLessonIdx === 0}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
            >
              Prev
            </button>
            <button
              onClick={handleNextLesson}
              disabled={activeLessonIdx === course.lessons.length - 1}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
            >
              Next
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 lg:hidden cursor-pointer"
              aria-label="Toggle Outline Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Display Screen */}
        <div className="relative w-full aspect-video bg-black shrink-0">
          {currentLesson?.videoUrl ? (
            <iframe
              src={currentLesson.videoUrl}
              title={currentLesson.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-3">
              <Play className="w-12 h-12 text-slate-600 animate-pulse" />
              <p className="text-sm">Video Lesson Feed Loading...</p>
            </div>
          )}
        </div>

        {/* Dynamic Class Completion banner if finished */}
        {progressDetails.percent === 100 && (
          <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-b border-emerald-500/30 p-4.5 text-center flex flex-col sm:flex-row items-center justify-center gap-3.5 animate-slide-in shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-spin" />
              <p className="text-sm font-bold text-emerald-800 dark:text-emerald-350">
                Congratulations! You completed all syllabus modules.
              </p>
            </div>
            <Link
              to="/profile"
              className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow transition-all hover:scale-105"
            >
              Generate Certificate
            </Link>
          </div>
        )}

        {/* Tab Selection Row */}
        <div className="p-6 flex-1 space-y-5">
          <div className="border-b border-slate-200 dark:border-slate-800 flex gap-5">
            {[
              { id: 'overview', label: 'Lesson Overview' },
              { id: 'notes', label: 'Study Notes pad' },
              { id: 'resources', label: 'Links & Attachments' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-2.5 text-xs uppercase font-extrabold tracking-wider border-b-2 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-brand-600 text-slate-900 dark:border-brand-400 dark:text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Bottom Tabs content layout */}
          <div>
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  {currentLesson?.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  In this course module, we focus on step-by-step implementation. Review the concepts covered in this segment, test your code, and mark the module complete in the list on the side.
                </p>
                <div className="flex gap-4 items-center bg-slate-100/50 border border-slate-200/50 p-4.5 rounded-2xl dark:bg-slate-900/40 dark:border-slate-800">
                  <div className="h-10 w-10 bg-brand-50 text-brand-655 flex items-center justify-center rounded-xl font-bold dark:bg-brand-950/20 dark:text-brand-400">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{course.instructor}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">Curriculum Instructor & Architect</p>
                  </div>
                </div>
              </div>
            )}

            {/* NOTES TAB */}
            {activeTab === 'notes' && (
              <div className="space-y-4 animate-slide-in">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Personal Code Scratchpad</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">Notes autosave in your local workspace session</p>
                  </div>
                  <button
                    onClick={handleSaveNotes}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-brand-600 dark:hover:bg-brand-500 text-white px-3.5 py-2 text-xs font-bold shadow-sm transition-all cursor-pointer hover:scale-105"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Notes
                  </button>
                </div>
                <textarea
                  placeholder="Type commands, code snippets, or study notes here..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  rows="6"
                  className="w-full rounded-2xl border border-slate-200 bg-white p-4 font-mono text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 shadow-inner"
                />
              </div>
            )}

            {/* RESOURCES TAB */}
            {activeTab === 'resources' && (
              <div className="space-y-3.5 animate-slide-in">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Study Handouts & Repositories</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Notebook className="w-5 h-5 text-indigo-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">GitHub Code Repo</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Syllabus example repos</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                  
                  <a
                    href="https://google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-pink-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">PDF Cheat Sheet</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Summary commands lists</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: COLLAPSIBLE SYLLABUS MENU SIDEBAR */}
      <div
        className={`${
          sidebarOpen ? 'w-80 border-l' : 'w-0'
        } shrink-0 bg-white border-slate-200 dark:border-slate-800 dark:bg-slate-900 h-full flex flex-col transition-all duration-300 overflow-hidden lg:relative lg:block fixed right-0 top-14 bottom-0 z-30 lg:top-0`}
      >
        <div className="p-4.5 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white">Curriculum Outline</h3>
          
          {/* Progress row */}
          <div className="mt-3 space-y-2">
            <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 dark:text-slate-400">
              <span>{progressDetails.completed} / {progressDetails.total} completed</span>
              <span>{progressDetails.percent}%</span>
            </div>
            <div className="h-1 w-full bg-slate-100 rounded-full dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-brand-650 rounded-full transition-all duration-300"
                style={{ width: `${progressDetails.percent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Modules List Scroller */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {course.lessons.map((lesson, idx) => {
            const isCompleted = progressDetails.completedIds.includes(lesson.id);
            const isActive = idx === activeLessonIdx;

            return (
              <div
                key={lesson.id}
                onClick={() => {
                  setActiveLessonIdx(idx);
                  if (window.innerWidth < 1024) setSidebarOpen(false); // auto close mobile side-menu
                }}
                className={`p-4 text-left cursor-pointer transition-all flex items-start gap-3.5 hover:bg-slate-100 dark:hover:bg-slate-950/20 ${
                  isActive ? 'bg-brand-50/50 dark:bg-brand-950/20 border-l-3 border-brand-600' : ''
                }`}
              >
                {/* Checkbox item */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleToggleCompletion(lesson.id);
                  }}
                  className={`mt-0.5 transition-all hover:scale-115 cursor-pointer shrink-0 ${
                    isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400 dark:text-slate-500 hover:text-brand-600'
                  }`}
                  aria-label={isCompleted ? "Mark Lesson Incomplete" : "Mark Lesson Complete"}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-50 dark:fill-emerald-950/10" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600 hover:border-brand-500" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-bold truncate leading-snug transition-colors ${
                    isActive ? 'text-brand-700 dark:text-brand-300 font-extrabold' : 'text-slate-700 dark:text-slate-300'
                  }`}>
                    {idx + 1}. {lesson.title}
                  </p>
                  <p className={`text-[10px] mt-1 flex items-center gap-2 transition-colors ${
                    isActive ? 'text-brand-600 dark:text-brand-400 font-semibold' : 'text-slate-400 dark:text-slate-400'
                  }`}>
                    <span>Video Lesson</span>
                    <span>•</span>
                    <span>{lesson.duration}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dynamic Celebration Modal overlay */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
          {/* Rich Confetti particles (120 particles with varying sizes and fall rates) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(120)].map((_, i) => {
              const left = Math.random() * 100;
              const delay = Math.random() * 5;
              const duration = 2.5 + Math.random() * 3.5;
              const size = 6 + Math.random() * 10;
              const color = ['bg-brand-500', 'bg-indigo-500', 'bg-pink-500', 'bg-amber-400', 'bg-emerald-500', 'bg-rose-500', 'bg-sky-400'][i % 7];
              const rotate = Math.random() * 360;
              return (
                <div
                  key={i}
                  className={`absolute rounded-sm ${color} opacity-80`}
                  style={{
                    left: `${left}%`,
                    top: `-20px`,
                    width: `${size}px`,
                    height: `${size}px`,
                    transform: `rotate(${rotate}deg)`,
                    animation: `confetti-fall ${duration}s linear infinite`,
                    animationDelay: `${delay}s`
                  }}
                />
              );
            })}
          </div>

          {/* Card */}
          <div className="glass max-w-md w-full rounded-3xl p-8 text-center space-y-6 relative border border-brand-500/25 dark:border-slate-800 shadow-2xl animate-scale-up">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/20 animate-bounce">
              <Sparkles className="h-10 w-10 animate-pulse" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Curriculum Mastered!
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                You have successfully completed all syllabus modules and unlocked your graduation credentials for:
              </p>
              <p className="font-extrabold text-brand-600 dark:text-brand-400 text-sm md:text-base py-1 leading-snug">
                {course.title}
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Link
                to="/profile"
                className="rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 py-3 text-xs font-bold text-white shadow-md shadow-brand-500/20 hover:from-brand-500 hover:to-indigo-500 transition-all hover:scale-[1.02] cursor-pointer"
              >
                View Verified Certificate
              </Link>
              <button
                onClick={() => setShowCelebration(false)}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 py-3 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Return to Classroom
              </button>
            </div>
          </div>

          <style>{`
            @keyframes confetti-fall {
              0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
              }
              100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
              }
            }
          `}</style>
        </div>
      )}

    </div>
  );
};

export default CourseLearn;
