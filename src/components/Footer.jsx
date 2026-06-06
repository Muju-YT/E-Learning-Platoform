import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Code, Globe, Users, Play, ExternalLink } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 shadow-md">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                EduSphere
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Interactive E-Learning platform providing industry-level certification paths designed and led by technical specialists.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors" aria-label="GitHub">
                <Code className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors" aria-label="Twitter">
                <Globe className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors" aria-label="LinkedIn">
                <Users className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors" aria-label="YouTube">
                <Play className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Popular Tracks
            </h3>
            <ul className="mt-4 space-y-2.5">
              {['Web Dev', 'AI & Machine Learning', 'Cloud Architecture', 'Data Structures'].map((category) => (
                <li key={category}>
                  <Link to="/courses" className="text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms Resources */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5">
              {['Tutorials', 'Documentation', 'Student Forum', 'Certificate Registry'].map((resource) => (
                <li key={resource}>
                  <a href="#" className="text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors flex items-center gap-1">
                    {resource}
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Stay Updated
            </h3>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Subscribe to get updates on new curriculum drops.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="Enter email"
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              />
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-brand-600 dark:hover:bg-brand-500 transition-all cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-100 pt-8 dark:border-slate-800">
          <p className="text-center text-xs text-slate-400 dark:text-slate-500">
            &copy; {new Date().getFullYear()} EduSphere Inc. All rights reserved. Made for professional learners.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
