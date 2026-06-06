import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { BookOpen, Users, Star, DollarSign, Plus, X, Trash2, PlusCircle } from 'lucide-react';

export const InstructorDashboard = () => {
  const { user } = useAuth();
  const { courses, createCourse } = useCourses();

  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Web Dev');
  const [level, setLevel] = useState('Beginner');
  const [gradient, setGradient] = useState('from-brand-600 to-indigo-600');
  const [lessons, setLessons] = useState([
    { title: 'Introductory Module Overview', duration: '12:30', videoUrl: 'https://www.youtube.com/embed/Ke90Tje7VS0' }
  ]);

  if (!user) return null;

  // Filter courses created by this instructor
  const instructorCourses = courses.filter(c => c.instructor === user.name);

  // Stats calculation
  const totalCourses = instructorCourses.length;
  const totalStudents = instructorCourses.reduce((acc, curr) => acc + (curr.students || 0), 0);
  const avgRating = totalCourses > 0
    ? (instructorCourses.reduce((acc, curr) => acc + curr.rating, 0) / totalCourses).toFixed(2)
    : "5.00";

  // Mock revenue: $15 per student enrolled
  const totalMockRevenue = (totalStudents * 15.5).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  const stats = [
    { label: "Published Curriculums", value: totalCourses, icon: <BookOpen className="w-5 h-5 text-brand-650" /> },
    { label: "Active Class Students", value: totalStudents.toLocaleString(), icon: <Users className="w-5 h-5 text-indigo-550" /> },
    { label: "Instructor Avg. Rating", value: avgRating, icon: <Star className="w-5 h-5 text-amber-500 fill-amber-50 dark:fill-amber-950/10" /> },
    { label: "Platform Revenue Share", value: totalMockRevenue, icon: <DollarSign className="w-5 h-5 text-emerald-555" /> }
  ];

  const gradientOptions = [
    { name: "Royal Purple", value: "from-brand-600 to-indigo-600" },
    { name: "Electric Pink", value: "from-purple-600 to-pink-600" },
    { name: "Forest Emerald", value: "from-emerald-500 to-teal-600" },
    { name: "Solar Orange", value: "from-amber-500 to-orange-600" },
    { name: "Rose Gold", value: "from-rose-500 to-red-600" },
    { name: "Oceanic Cyan", value: "from-cyan-600 to-blue-800" }
  ];

  // Syllabus lesson management helpers
  const handleAddLessonInput = () => {
    setLessons([...lessons, { title: '', duration: '15:00', videoUrl: 'https://www.youtube.com/embed/Ke90Tje7VS0' }]);
  };

  const handleRemoveLessonInput = (index) => {
    if (lessons.length === 1) return;
    setLessons(lessons.filter((_, idx) => idx !== index));
  };

  const handleLessonValueChange = (index, field, value) => {
    const updated = lessons.map((les, idx) => {
      if (idx === index) {
        return { ...les, [field]: value };
      }
      return les;
    });
    setLessons(updated);
  };

  const handleCreateCourseSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    // Check that lessons are filled
    const lessonsEmpty = lessons.some(l => !l.title.trim());
    if (lessonsEmpty) return;

    const courseData = {
      title: title.trim(),
      description: description.trim(),
      category,
      level,
      gradient,
      lessons: lessons.map((l, idx) => ({
        id: `custom-les-${Date.now()}-${idx}`,
        title: l.title.trim(),
        duration: l.duration || '10:00',
        videoUrl: l.videoUrl || 'https://www.youtube.com/embed/Ke90Tje7VS0'
      }))
    };

    createCourse(user.id, user.name, courseData);

    // Reset Form & Close
    setTitle('');
    setDescription('');
    setCategory('Web Dev');
    setLevel('Beginner');
    setGradient('from-brand-600 to-indigo-600');
    setLessons([{ title: 'Introductory Module Overview', duration: '12:30', videoUrl: 'https://www.youtube.com/embed/Ke90Tje7VS0' }]);
    setModalOpen(false);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Instructor Hub
            </h1>
            <p className="text-sm text-slate-1000 dark:text-slate-400 mt-1">
              Curate, configure, and monitor your course syllabi metrics
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5.5 py-3 text-xs font-bold text-white shadow-md shadow-brand-500/25 hover:from-brand-500 hover:to-indigo-500 transition-all hover:scale-105 cursor-pointer"
          >
            <Plus className="w-4.5 h-4.5" />
            Build Curriculum
          </button>
        </div>

        {/* Admin stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-5 rounded-3xl flex items-center justify-between shadow-sm">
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

        {/* Authored Courses List */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Published Specializations</h3>
          {instructorCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {instructorCourses.map((c) => (
                <div key={c.id} className="relative group">
                  {/* Reuse CourseCard but simple representation if needed, or fully embed card */}
                  <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm transition-all hover:-translate-y-0.5">
                    <div className={`h-24 bg-gradient-to-tr ${c.gradient} p-4.5 text-white flex flex-col justify-between`}>
                      <span className="self-start rounded-lg bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase backdrop-blur-sm">
                        {c.category}
                      </span>
                      <h4 className="font-extrabold truncate text-sm">{c.title}</h4>
                    </div>
                    <div className="p-4.5 space-y-3">
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span>Students Enrolled:</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{(c.students || 0).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span>Course Rating:</span>
                        <span className="flex items-center gap-1 font-bold text-amber-500"><Star className="w-3.5 h-3.5 fill-current" /> {c.rating}</span>
                      </div>
                      <div className="border-t border-slate-100 dark:border-slate-800 pt-3.5 flex justify-between gap-2">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">{c.level} Track</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">{c.lessons.length} Modules</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-4">
              <BookOpen className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">You haven't authored any courses yet</h4>
                <p className="text-xs text-slate-400 mt-1">Design an interactive technical specialization and publish it instantly.</p>
              </div>
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-xl bg-brand-650 hover:bg-brand-500 text-white text-xs font-bold px-4.5 py-2 cursor-pointer shadow-sm"
              >
                Create First Course
              </button>
            </div>
          )}
        </div>

        {/* CURRICULUM CREATOR DIALOG MODAL */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative animate-slide-in">
              
              {/* Modal Header */}
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 shrink-0">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Build Course Curriculum</h3>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">Design structural coding lessons and syllabus tags</p>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 transition-colors cursor-pointer"
                  aria-label="Close Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleCreateCourseSubmit} className="space-y-4">
                
                {/* Title */}
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Course Specialization Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Master Next.js Framework & API Design"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white/60 p-3 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-250 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                {/* Grid Inputs for Tag selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Category */}
                  <div>
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Category Tag</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 focus:outline-none cursor-pointer"
                    >
                      {['Web Dev', 'Cloud', 'DSA', 'Mobile Dev', 'AI', 'Cyber Security'].map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Level */}
                  <div>
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Difficulty Level</label>
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 focus:outline-none cursor-pointer"
                    >
                      {['Beginner', 'Intermediate', 'Advanced'].map(lvl => (
                        <option key={lvl} value={lvl}>{lvl}</option>
                      ))}
                    </select>
                  </div>

                  {/* Cover Design select */}
                  <div>
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Banner Cover Theme</label>
                    <select
                      value={gradient}
                      onChange={(e) => setGradient(e.target.value)}
                      className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 focus:outline-none cursor-pointer"
                    >
                      {gradientOptions.map(grad => (
                        <option key={grad.value} value={grad.value}>{grad.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Curriculum Abstract Description</label>
                  <textarea
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide a short description mapping what users learn in this curriculum track..."
                    rows="3.5"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white/60 p-3 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-250 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                {/* Syllabus Modules creation Section */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-1000 dark:text-slate-400">Curriculum Syllabus Modules</label>
                    <button
                      type="button"
                      onClick={handleAddLessonInput}
                      className="inline-flex items-center gap-1 text-[11px] font-extrabold text-brand-655 dark:text-brand-450 hover:underline cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      Add Module
                    </button>
                  </div>

                  {/* Dynamic inputs list */}
                  <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                    {lessons.map((les, idx) => (
                      <div key={idx} className="flex gap-2.5 items-center">
                        <span className="flex h-7 w-7 items-center justify-center bg-slate-100 rounded-lg text-xs font-bold text-slate-500 shrink-0 dark:bg-slate-800 dark:text-slate-400">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          required
                          value={les.title}
                          onChange={(e) => handleLessonValueChange(idx, 'title', e.target.value)}
                          placeholder="Lesson module title (e.g. Setting up Context Auth)"
                          className="flex-1 rounded-lg border border-slate-200 bg-white/60 p-2 text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-250 focus:outline-none focus:border-brand-500"
                        />
                        <input
                          type="text"
                          required
                          value={les.duration}
                          onChange={(e) => handleLessonValueChange(idx, 'duration', e.target.value)}
                          placeholder="12:30"
                          className="w-16 rounded-lg border border-slate-200 bg-white/60 p-2 text-xs text-slate-800 text-center dark:border-slate-800 dark:bg-slate-950 dark:text-slate-250 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveLessonInput(idx)}
                          disabled={lessons.length === 1}
                          className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg disabled:opacity-30 transition-colors cursor-pointer dark:hover:bg-rose-950/20"
                          aria-label="Remove Module Input"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-end gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 px-4.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 dark:bg-brand-600 px-4.5 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:hover:bg-brand-500 transition-colors shadow cursor-pointer"
                  >
                    Publish Track
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default InstructorDashboard;
