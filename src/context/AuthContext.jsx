import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Pre-seeded demo accounts (password is hashed conceptually — here we just store plaintext for mock)
const DEMO_USERS = [
  { id: 'demo-donor-1', name: 'Ahmed Ali', email: 'donor@yusr.ma', password: 'donor123', role: 'donor' },
  { id: 'demo-hospital-1', name: 'Central University Hospital', email: 'hospital@yusr.ma', password: 'hospital123', role: 'hospital', verified: true },
  { id: 'demo-bank-1', name: 'National Blood Bank', email: 'bank@yusr.ma', password: 'bank123', role: 'bloodBank', verified: true },
];

const STORAGE_KEY = 'yusr-auth';
const USERS_KEY = 'yusr-users';

export const AuthProvider = ({ children }) => {
  // Load persisted user on mount
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  // In-memory + localStorage user store
  const [userStore, setUserStore] = useState(() => {
    try {
      const stored = localStorage.getItem(USERS_KEY);
      return stored ? JSON.parse(stored) : [...DEMO_USERS];
    } catch {
      return [...DEMO_USERS];
    }
  });

  // Persist auth state
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  // Persist user store
  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(userStore));
  }, [userStore]);

  const isAuthenticated = !!user;

  const signIn = (email, password) => {
    const found = userStore.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return { success: false, error: 'Invalid email or password.' };
    }
    const sessionUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
      token: 'mock-jwt-' + Date.now(),
      verified: found.verified || false,
    };
    setUser(sessionUser);
    return { success: true, user: sessionUser };
  };

  const signUp = (name, email, password, role) => {
    // Check for duplicate email
    const exists = userStore.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
      id: 'user-' + Date.now(),
      name,
      email,
      password,
      role,
      verified: false,
    };
    setUserStore((prev) => [...prev, newUser]);

    // Auto sign-in
    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      token: 'mock-jwt-' + Date.now(),
      verified: false,
    };
    setUser(sessionUser);
    return { success: true, user: sessionUser };
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
