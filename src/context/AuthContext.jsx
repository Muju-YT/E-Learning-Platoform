import React, { createContext, useContext, useState, useEffect } from 'react';
import { hashPassword, generateJWT, decodeJWT } from '../utils/crypto';

const AuthContext = createContext();

const DEFAULT_USERS = [
  {
    id: "user-student-1",
    name: "Alex Johnson",
    username: "student",
    email: "student@el.com",
    // SHA-256 hash of "password"
    passwordHash: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
    role: "student",
    title: "Enthusiastic Learner",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
    bio: "Computer Science student passionate about full stack development and machine learning.",
    badges: ["Fast Learner", "Problem Solver", "React Master"],
    completedHours: 24,
    enrolledCount: 3
  },
  {
    id: "user-instructor-1",
    name: "Dr. Sarah Jenkins",
    username: "instructor",
    email: "instructor@el.com",
    // SHA-256 hash of "password"
    passwordHash: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
    role: "instructor",
    title: "Senior Architect & Educator",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop",
    bio: "Ex-Google Staff Engineer with 10+ years of teaching full stack development. Building high-quality scalable courses.",
    createdCount: 2,
    studentsCount: 21600
  },
  {
    id: "user-admin-1",
    name: "Chief Admin",
    username: "admin",
    email: "admin@el.com",
    // SHA-256 hash of "password"
    passwordHash: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
    role: "admin",
    title: "Platform Administrator",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=admin",
    bio: "EduSphere system administrator managing courses, users, and platform statistics.",
    badges: ["Admin Portal Access"]
  }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize and Sync with localStorage
  useEffect(() => {
    // 1. Get user registry
    const storedUsers = localStorage.getItem('el_users');
    let currentUsersList = [];
    if (!storedUsers) {
      localStorage.setItem('el_users', JSON.stringify(DEFAULT_USERS));
      currentUsersList = DEFAULT_USERS;
    } else {
      currentUsersList = JSON.parse(storedUsers);
    }
    setUsers(currentUsersList);

    // 2. Perform JWT Token Session Recovery
    const token = localStorage.getItem('el_token');
    if (token) {
      const decoded = decodeJWT(token);
      if (decoded) {
        const matchedUser = currentUsersList.find(u => u.id === decoded.id);
        if (matchedUser) {
          setUser(matchedUser);
        } else {
          localStorage.removeItem('el_token');
        }
      } else {
        localStorage.removeItem('el_token');
      }
    }
    setLoading(false);
  }, []);

  // Sync users list to state & storage
  const syncUsersList = (updatedList) => {
    localStorage.setItem('el_users', JSON.stringify(updatedList));
    setUsers(updatedList);
  };

  // Real Hashed Log-In Flow
  const login = async (emailOrUsername, password) => {
    const list = JSON.parse(localStorage.getItem('el_users')) || users;
    
    // Find user by email or username
    const matchedUser = list.find(
      (u) => u.email.toLowerCase() === emailOrUsername.toLowerCase() || u.username.toLowerCase() === emailOrUsername.toLowerCase()
    );

    if (!matchedUser) {
      return { success: false, error: "User not found." };
    }

    // Hash the inputted password and check match
    const hashedPass = await hashPassword(password);
    if (matchedUser.passwordHash !== hashedPass) {
      return { success: false, error: "Incorrect password." };
    }

    // Generate simulated JWT Access Token
    const token = generateJWT(matchedUser);
    localStorage.setItem('el_token', token);
    setUser(matchedUser);

    return { success: true, user: matchedUser };
  };

  // Real Signup Validation & Persistence
  const signup = async (name, username, email, password, role) => {
    const list = JSON.parse(localStorage.getItem('el_users')) || users;

    // Check email syntax
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, error: "Invalid email format." };
    }

    // Check password length
    if (password.length < 8) {
      return { success: false, error: "Password must be at least 8 characters long." };
    }

    // Duplicate Check
    const emailExists = list.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (emailExists) {
      return { success: false, error: "Email already exists in database." };
    }

    const usernameExists = list.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (usernameExists) {
      return { success: false, error: "Username already exists in database." };
    }

    // Cryptographical Hashing
    const hashedPass = await hashPassword(password);

    // Save record
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      username: username.toLowerCase().trim(),
      email: email.toLowerCase().trim(),
      passwordHash: hashedPass,
      role: role || 'student',
      title: role === 'instructor' ? 'Expert Instructor' : role === 'admin' ? 'Administrator' : 'Active Learner',
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${username}`,
      bio: role === 'instructor' ? 'Professional educator dedicated to teaching.' : role === 'admin' ? 'EduSphere system administrator.' : 'Curious mind mapping my learning journey.',
      badges: role === 'instructor' ? [] : role === 'admin' ? ["Admin Portal Access"] : ["Newbie"],
      completedHours: 0,
      enrolledCount: 0
    };

    const updated = [...list, newUser];
    syncUsersList(updated);

    // Auto-login after successful registration
    const token = generateJWT(newUser);
    localStorage.setItem('el_token', token);
    setUser(newUser);

    return { success: true, user: newUser };
  };

  // Real Token Clearance Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('el_token');
    return { success: true };
  };

  const updateProfile = (updatedData) => {
    if (!user) return { success: false, error: "Not logged in" };
    
    const list = JSON.parse(localStorage.getItem('el_users')) || users;
    const updatedUser = { ...user, ...updatedData };
    
    const updatedList = list.map(u => u.id === user.id ? updatedUser : u);
    syncUsersList(updatedList);
    setUser(updatedUser);

    return { success: true, user: updatedUser };
  };

  // Administrative Actions
  const deleteUser = (userId) => {
    const list = JSON.parse(localStorage.getItem('el_users')) || users;
    const updatedList = list.filter(u => u.id !== userId);
    syncUsersList(updatedList);
  };

  const updateUserRole = (userId, newRole) => {
    const list = JSON.parse(localStorage.getItem('el_users')) || users;
    const updatedList = list.map(u => {
      if (u.id === userId) {
        return {
          ...u,
          role: newRole,
          title: newRole === 'instructor' ? 'Expert Instructor' : newRole === 'admin' ? 'Administrator' : 'Active Learner'
        };
      }
      return u;
    });
    syncUsersList(updatedList);

    // If active profile role changed, sync current user state too
    if (user && user.id === userId) {
      const activeUpdatedUser = updatedList.find(u => u.id === userId);
      setUser(activeUpdatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, users, login, signup, logout, updateProfile, deleteUser, updateUserRole, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
