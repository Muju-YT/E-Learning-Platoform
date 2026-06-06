import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { CourseCard } from '../components/CourseCard';
import { Search, Compass, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const Courses = () => {
  const { courses } = useCourses();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search/Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [sortBy, setSortBy] = useState('popular'); // popular, rating, title

  // Sync state with URL search parameters (e.g., from search submit on Home page)
  useEffect(() => {
    const search = searchParams.get('search');
    if (search) setSearchQuery(search);

    const category = searchParams.get('category');
    if (category) setSelectedCategory(category);
  }, [searchParams]);

  // Handle filter changes
  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    // update URL
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams);
  };

  const categories = ['All', 'Web Dev', 'Cloud', 'DSA', 'Mobile Dev', 'AI', 'Cyber Security'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Apply filters and search
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      course.category.toLowerCase() === selectedCategory.toLowerCase() ||
      (selectedCategory === 'AI' && course.category === 'AI');

    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  // Apply sorting
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === 'popular') {
      return b.students - a.students;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
            <Compass className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white leading-none">
              Explore Syllabi Catalog
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Advance your tech stack with structured developer learning tracks
            </p>
          </div>
        </div>

        {/* Filter Toolbar Controls */}
        <div className="mt-8 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Search className="h-4.5 w-4.5" />
            </span>
            <input
              type="text"
              placeholder="Search courses, instructors, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 shadow-sm"
            />
          </div>

          {/* Level Filter & Sorting options */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Level Selector */}
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-transparent border-none focus:outline-none cursor-pointer"
                aria-label="Filter by Difficulty Level"
              >
                <option value="All">Difficulty: All Levels</option>
                {levels.filter(l => l !== 'All').map(lvl => (
                  <option key={lvl} value={lvl}>{lvl}</option>
                ))}
              </select>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-transparent border-none focus:outline-none cursor-pointer"
                aria-label="Sort Courses Order"
              >
                <option value="popular">Sort: Most Popular</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="title">Sort: Alphabetical</option>
              </select>
            </div>

          </div>
        </div>

        {/* Category Horizontal Filter Tags */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-300">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-2xl px-5 py-2 text-xs font-bold transition-all shrink-0 cursor-pointer ${
                selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-slate-900 text-white dark:bg-brand-600'
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800'
              }`}
            >
              {cat === 'All' ? 'All categories' : cat === 'AI' ? 'AI / ML' : cat}
            </button>
          ))}
        </div>

        {/* Catalog Grid */}
        {sortedCourses.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white dark:bg-slate-900">
            <Compass className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
            <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-slate-200">No courses match your criteria</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Try adjusting your keyword query, category filter, or sorting options.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedLevel('All');
                setSearchParams({});
              }}
              className="mt-5 rounded-2xl bg-brand-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-brand-500 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Courses;
