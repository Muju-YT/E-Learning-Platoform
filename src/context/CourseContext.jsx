import React, { createContext, useContext, useState, useEffect } from 'react';
import { preloadedCourses } from '../data/courses';

const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [progress, setProgress] = useState({});
  const [recentlyViewed, setRecentlyViewed] = useState({});
  const [reviews, setReviews] = useState({});
  const [toasts, setToasts] = useState([]);

  // Load initial data
  useEffect(() => {
    // 1. Load Courses (preloaded + custom user-created)
    const customCourses = localStorage.getItem('el_custom_courses');
    const parsedCustom = customCourses ? JSON.parse(customCourses) : [];
    setCourses([...preloadedCourses, ...parsedCustom]);

    // 2. Load Enrollments
    const storedEnrollments = localStorage.getItem('el_enrollments');
    setEnrollments(storedEnrollments ? JSON.parse(storedEnrollments) : []);

    // 3. Load Progress
    const storedProgress = localStorage.getItem('el_progress');
    setProgress(storedProgress ? JSON.parse(storedProgress) : {});

    // 4. Load Recently Viewed
    const storedViewed = localStorage.getItem('el_recently_viewed');
    setRecentlyViewed(storedViewed ? JSON.parse(storedViewed) : {});

    // 5. Load Reviews
    const storedReviews = localStorage.getItem('el_reviews');
    setReviews(storedReviews ? JSON.parse(storedReviews) : {});
  }, []);

  // Sync state changes with localStorage
  const saveCustomCourses = (updatedCourses) => {
    const customOnly = updatedCourses.filter(c => !preloadedCourses.some(pc => pc.id === c.id));
    localStorage.setItem('el_custom_courses', JSON.stringify(customOnly));
    setCourses(updatedCourses);
  };

  // Toast System
  const triggerToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Enrollment actions
  const enrollInCourse = (userId, courseId) => {
    if (!userId) {
      triggerToast("Please log in to enroll", "error");
      return false;
    }

    const alreadyEnrolled = enrollments.some(e => e.userId === userId && e.courseId === courseId);
    if (alreadyEnrolled) {
      triggerToast("Already enrolled in this course!", "warning");
      return false;
    }

    const newEnrollment = {
      userId,
      courseId,
      enrolledAt: new Date().toISOString()
    };

    const updated = [...enrollments, newEnrollment];
    setEnrollments(updated);
    localStorage.setItem('el_enrollments', JSON.stringify(updated));

    // Initialize progress for this course
    const userProgress = progress[userId] || {};
    const updatedProgress = {
      ...progress,
      [userId]: {
        ...userProgress,
        [courseId]: [] // Completed lesson IDs list starts empty
      }
    };
    setProgress(updatedProgress);
    localStorage.setItem('el_progress', JSON.stringify(updatedProgress));

    triggerToast("Successfully enrolled! Happy learning.", "success");
    return true;
  };

  // Lesson completion toggle
  const toggleLessonCompletion = (userId, courseId, lessonId) => {
    if (!userId) return;

    const userProgress = progress[userId] || {};
    const courseCompletedLessons = userProgress[courseId] || [];

    let updatedLessons;
    let isCompleted;

    if (courseCompletedLessons.includes(lessonId)) {
      updatedLessons = courseCompletedLessons.filter(id => id !== lessonId);
      isCompleted = false;
    } else {
      updatedLessons = [...courseCompletedLessons, lessonId];
      isCompleted = true;
    }

    const updatedProgress = {
      ...progress,
      [userId]: {
        ...userProgress,
        [courseId]: updatedLessons
      }
    };

    setProgress(updatedProgress);
    localStorage.setItem('el_progress', JSON.stringify(updatedProgress));

    // Trigger Toast Alert
    if (isCompleted) {
      triggerToast("Lesson completed! Keep it up.", "success");
    } else {
      triggerToast("Lesson marked incomplete.", "info");
    }
  };

  // Add course (Instructor action)
  const createCourse = (instructorId, instructorName, courseData) => {
    const newCourse = {
      ...courseData,
      id: `course-${Date.now()}`,
      instructor: instructorName,
      instructorTitle: "Platform Instructor",
      rating: 5.0,
      students: 0,
      gradient: courseData.gradient || "from-brand-600 to-indigo-600",
      icon: "BookOpen"
    };

    const updatedCourses = [...courses, newCourse];
    saveCustomCourses(updatedCourses);
    triggerToast("Course published successfully!", "success");
    return newCourse;
  };

  // Add review
  const addReview = (courseId, userId, userName, rating, comment) => {
    const courseReviews = reviews[courseId] || [];
    const newReview = {
      id: `review-${Date.now()}`,
      userId,
      userName,
      rating: Number(rating),
      comment,
      createdAt: new Date().toISOString()
    };

    const updatedReviews = {
      ...reviews,
      [courseId]: [newReview, ...courseReviews]
    };
    setReviews(updatedReviews);
    localStorage.setItem('el_reviews', JSON.stringify(updatedReviews));

    // Recalculate average rating for course
    const allRatings = updatedReviews[courseId].map(r => r.rating);
    const avgRating = allRatings.reduce((a, b) => a + b, 0) / allRatings.length;

    const updatedCourses = courses.map(c => {
      if (c.id === courseId) {
        return { ...c, rating: parseFloat(avgRating.toFixed(2)) };
      }
      return c;
    });
    saveCustomCourses(updatedCourses);

    triggerToast("Review submitted!", "success");
  };

  // Get progress statistics
  const getCourseProgress = (userId, courseId) => {
    if (!userId || !progress[userId] || !progress[userId][courseId]) return 0;
    const course = courses.find(c => c.id === courseId);
    if (!course || !course.lessons.length) return 0;

    const completedCount = progress[userId][courseId].length;
    const totalCount = course.lessons.length;
    return Math.round((completedCount / totalCount) * 100);
  };

  const getCourseProgressDetails = (userId, courseId) => {
    const emptyDetails = { completed: 0, total: 0, percent: 0, completedIds: [] };
    if (!userId) return emptyDetails;
    
    const course = courses.find(c => c.id === courseId);
    if (!course) return emptyDetails;

    const userProgress = progress[userId] || {};
    const completedIds = userProgress[courseId] || [];
    
    const completed = completedIds.length;
    const total = course.lessons.length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { completed, total, percent, completedIds };
  };

  // Track recently viewed
  const recordRecentlyViewed = (userId, courseId) => {
    if (!userId) return;
    
    const userViewed = recentlyViewed[userId] || [];
    // remove if exists to push it to top
    const filtered = userViewed.filter(id => id !== courseId);
    const updated = [courseId, ...filtered].slice(0, 4); // Keep top 4

    const updatedRecentlyViewed = {
      ...recentlyViewed,
      [userId]: updated
    };
    setRecentlyViewed(updatedRecentlyViewed);
    localStorage.setItem('el_recently_viewed', JSON.stringify(updatedRecentlyViewed));
  };

  const isEnrolled = (userId, courseId) => {
    if (!userId) return false;
    return enrollments.some(e => e.userId === userId && e.courseId === courseId);
  };

  return (
    <CourseContext.Provider value={{
      courses,
      enrollments,
      progress,
      recentlyViewed,
      reviews,
      toasts,
      triggerToast,
      removeToast,
      enrollInCourse,
      toggleLessonCompletion,
      createCourse,
      addReview,
      getCourseProgress,
      getCourseProgressDetails,
      recordRecentlyViewed,
      isEnrolled
    }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => useContext(CourseContext);
