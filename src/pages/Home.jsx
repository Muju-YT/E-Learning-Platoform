import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';
import { CourseCard } from '../components/CourseCard';
import { Search, Sparkles, ShieldCheck, Award, Zap, Star, ArrowRight } from 'lucide-react';

export const Home = () => {
  const { courses } = useCourses();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Show top 3 rated courses for landing featured
  const featuredCourses = [...courses]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const stats = [
    { label: "Active Students", value: "250K+" },
    { label: "Expert Instructors", value: "80+" },
    { label: "Verified Certificates", value: "100K+" },
    { label: "Average Course Rating", value: "4.8" }
  ];

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-brand-600 dark:text-brand-400" />,
      title: "Interactive Video Syllabi",
      description: "Learn with segmented code lectures and check progress at your own pace."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      title: "Role-Based Hubs",
      description: "Dedicated control dashboards for students to learn and instructors to create curriculums."
    },
    {
      icon: <Award className="w-6 h-6 text-pink-600 dark:text-pink-400" />,
      title: "Printable Certificates",
      description: "Obtain mock verifiable credentials upon completing 100% of any course syllabus."
    }
  ];

  return (
    <div className="relative bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-28 overflow-hidden">
        {/* Colorful blur blobs */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 -z-10 h-72 w-full max-w-4xl rounded-full bg-gradient-to-r from-brand-400/25 to-indigo-400/25 blur-3xl dark:from-brand-900/15 dark:to-indigo-900/15"></div>
        
        <div className="mx-auto max-w-5xl text-center space-y-6">
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 border border-brand-200/50 dark:border-brand-900/30">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            Empowering Next-Gen Software Leaders
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Elevate Your Skillset,<br />
            <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent dark:from-brand-400 dark:to-indigo-400">
              Master Modern Tech
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base md:text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
            Professional-level curriculum in Web Development, Cloud Computing, Algorithms, AI/ML, and Cybersecurity. Direct source learning with verify-ready mock certificates.
          </p>

          {/* Interactive Search Bar Form */}
          <form onSubmit={handleSearchSubmit} className="mx-auto max-w-xl flex items-center p-2 rounded-2xl bg-white dark:bg-slate-900 shadow-lg border border-slate-200/80 dark:border-slate-800">
            <div className="relative flex-1 flex items-center pl-3">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="What skill do you want to learn today?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 py-2 pl-2 pr-4 text-sm text-slate-800 focus:outline-none dark:text-slate-200"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-500/20 hover:from-brand-500 hover:to-indigo-500 transition-all cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Quick Categories Tags */}
          <div className="pt-4 flex flex-wrap justify-center gap-2">
            {['Web Dev', 'Cloud', 'DSA', 'AI', 'Cyber Security'].map((cat) => (
              <Link
                key={cat}
                to={`/courses?category=${encodeURIComponent(cat)}`}
                className="rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:scale-[1.03] transition-all"
              >
                {cat === 'AI' ? 'AI / ML' : cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Board Section */}
      <section className="border-y border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-950 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent dark:from-brand-400 dark:to-indigo-300">
                  {stat.value}
                </p>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Prop Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center space-y-3">
          <h2 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Curated For High-Growth Professionals
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto">
            Our platform provides state-of-the-art features designed to fit both active learners and program coordinators.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-3xl border border-slate-200/70 bg-white shadow-sm hover:shadow-md transition-all dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800 shadow-inner mb-4">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{feat.title}</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Specializations
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Discover our top-rated paths and start coding instantly.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 hover:underline transition-all"
          >
            Explore Full Catalog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Loved By Thousands of Learners
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Read stories of transformation directly from our graduate database.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-3xl border border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm flex flex-col justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400 italic leading-relaxed">
              "The DSA syllabus helped me unlock interview secrets and land a senior backend role at Microsoft. The interactive tracking kept me focused."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Marcus Sterling</p>
                <p className="text-[10px] text-slate-400">Software Engineer II, Microsoft</p>
              </div>
              <div className="ml-auto flex text-amber-400"><Star className="w-3.5 h-3.5 fill-current" /></div>
            </div>
          </div>

          <div className="p-6 rounded-3xl border border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm flex flex-col justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400 italic leading-relaxed">
              "As an educator, I love how direct the interface is. Creating my React Native curriculum was smooth, and my first class enrolled 40+ students in a day."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80" alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Elena Rostova</p>
                <p className="text-[10px] text-slate-400">Platform Instructor & Developer</p>
              </div>
              <div className="ml-auto flex text-amber-400"><Star className="w-3.5 h-3.5 fill-current" /></div>
            </div>
          </div>

          <div className="p-6 rounded-3xl border border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm flex flex-col justify-between md:col-span-2 lg:col-span-1">
            <p className="text-sm text-slate-500 dark:text-slate-400 italic leading-relaxed">
              "The Full Stack track covers exactly what is needed for SaaS deployment today. Express, JWT authentication, and MongoDB schema design are extremely clear."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80" alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Claire Vane</p>
                <p className="text-[10px] text-slate-400">Junior Web Architect</p>
              </div>
              <div className="ml-auto flex text-amber-400"><Star className="w-3.5 h-3.5 fill-current" /></div>
            </div>
          </div>

        </div>
      </section>

      {/* Promo CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-tr from-brand-600 to-indigo-600 p-8 md:p-14 text-center text-white shadow-xl space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_100%)]"></div>
          
          <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight">
            Ready to Begin Your Specialization?
          </h2>
          <p className="mx-auto max-w-xl text-sm md:text-base text-brand-100 leading-relaxed">
            Join thousands of active students mastering React, Cloud Architecture, algorithms, and cybersecurity today. Zero prep needed.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            {user ? (
              <Link
                to={user.role === 'instructor' ? '/instructor' : '/dashboard'}
                className="w-full sm:w-auto rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-md hover:bg-slate-50 transition-all hover:scale-[1.03]"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="w-full sm:w-auto rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-md hover:bg-slate-50 transition-all hover:scale-[1.03]"
                >
                  Create Free Account
                </Link>
                <Link
                  to="/courses"
                  className="w-full sm:w-auto rounded-2xl border border-white/40 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-all"
                >
                  Browse Course Catalog
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
