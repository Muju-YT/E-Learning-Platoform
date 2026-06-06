import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { Certificate } from '../components/Certificate';
import { User, Award, Save, Edit3, ShieldAlert, Sparkles, BookOpenCheck } from 'lucide-react';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { courses, getCourseProgressDetails, triggerToast } = useCourses();

  // Edit form states
  const [name, setName] = useState(user?.name || '');
  const [title, setTitle] = useState(user?.title || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [isEditing, setIsEditing] = useState(false);

  // Certificate Modal State
  const [activeCert, setActiveCert] = useState(null); // { courseTitle, instructorName, dateCompleted }

  if (!user) return null;

  // Filter courses that are completed (100% progress)
  const completedCourses = courses.filter((c) => {
    const progressDetails = getCourseProgressDetails(user.id, c.id);
    return progressDetails.percent === 100;
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      triggerToast("Name cannot be empty.", "warning");
      return;
    }

    const res = updateProfile({ name: name.trim(), title: title.trim(), bio: bio.trim() });
    if (res.success) {
      triggerToast("Profile updated successfully!", "success");
      setIsEditing(false);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title Header */}
        <div>
          <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white leading-tight">
            My Profile
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your personal credentials, biography, and certificates
          </p>
        </div>

        {/* Profile Card & Bio Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Information card (Left 1 Col) */}
          <div className="lg:col-span-1 space-y-6">
            <div className="rounded-3xl border border-slate-200/85 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 text-center relative overflow-hidden">
              {/* Background gradient blur */}
              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-tr from-brand-655 to-indigo-650 opacity-90"></div>
              
              <div className="relative mt-8 flex flex-col items-center">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-24 w-24 rounded-full border-4 border-white dark:border-slate-900 object-cover shadow-md"
                  onError={(e) => {
                    e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`;
                  }}
                />
                <h3 className="mt-4 text-lg font-extrabold text-slate-800 dark:text-white">{user.name}</h3>
                <p className="text-xs font-semibold text-brand-650 dark:text-brand-400 mt-1">{user.title || 'Student Learner'}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-0.5">{user.role} Account</p>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 mt-6 pt-5 text-left space-y-3.5">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Email Address</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5 truncate">{user.email}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Biography</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1 whitespace-pre-line">
                    {user.bio || 'This user has not set a biography yet.'}
                  </p>
                </div>
              </div>

              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="mt-6 w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Profile Info
                </button>
              )}
            </div>

            {/* Badge gallery */}
            {user.role !== 'instructor' && (
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-brand-600" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Achievements & Badges</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {user.badges && user.badges.length > 0 ? (
                    user.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1 rounded-xl bg-brand-50 border border-brand-200/50 px-3 py-1.5 text-xs font-bold text-brand-700 dark:bg-brand-950/20 dark:border-brand-900/30 dark:text-brand-400"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                        {badge}
                      </span>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 italic">No achievements unlocked yet.</p>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Configuration Form / Certs List (Right 2 Cols) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Editing Pane Form */}
            {isEditing && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4 animate-slide-in">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Edit Profile Details</h3>
                <form onSubmit={handleSave} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Full Display Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full mt-1 rounded-xl border border-slate-200 bg-white/60 p-3 text-sm text-slate-800 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Job Title / Tagline</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Aspiring Frontend Engineer"
                      className="w-full mt-1 rounded-xl border border-slate-200 bg-white/60 p-3 text-sm text-slate-800 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Personal Biography</label>
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows="4"
                      placeholder="Share your learning track goals..."
                      className="w-full mt-1 rounded-xl border border-slate-200 bg-white/60 p-3 text-sm text-slate-800 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                    />
                  </div>

                  <div className="flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 px-4.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-slate-900 dark:bg-brand-655 px-4.5 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-colors shadow flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Certifications Credentials Section */}
            {user.role !== 'instructor' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Graduation Credentials & Certificates</h3>
                
                {completedCourses.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {completedCourses.map((c) => {
                      return (
                        <div key={c.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex justify-between items-center hover:shadow-md transition-all">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-amber-50 text-amber-500 flex items-center justify-center rounded-xl font-bold dark:bg-amber-950/20">
                              <Award className="w-5.5 h-5.5" />
                            </div>
                            <div className="min-w-0 max-w-[170px]">
                              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{c.title}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5">{c.category} Track</p>
                            </div>
                          </div>
                          <button
                            onClick={() => setActiveCert({
                              courseTitle: c.title,
                              instructorName: c.instructor,
                              dateCompleted: new Date().toISOString()
                            })}
                            className="rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-brand-600 dark:hover:bg-brand-500 text-white px-3.5 py-2.5 text-[11px] font-extrabold transition-all hover:scale-105 cursor-pointer shrink-0"
                          >
                            View Certificate
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3.5">
                    <BookOpenCheck className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">No certificates earned yet</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Complete 100% of any course syllabus modules to generate your official credentials badge.</p>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Dynamic Certificate Modal Portal */}
      {activeCert && (
        <Certificate
          studentName={user.name}
          courseTitle={activeCert.courseTitle}
          instructorName={activeCert.instructorName}
          dateCompleted={activeCert.dateCompleted}
          onClose={() => setActiveCert(null)}
        />
      )}

    </div>
  );
};

export default Profile;
