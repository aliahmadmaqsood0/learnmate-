import React, { createContext, useCallback, useContext, useState } from 'react';
import type { TeachingLanguage, UserProfile } from '../types';
import { loadLocalState, removeLocalState, saveLocalState } from '../utils/storage';

interface RegisterInput {
  fullName: string;
  email: string;
  preferredLanguage: TeachingLanguage;
  accessibilityPresetNote?: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  loginDemo: (email: string, rememberMe: boolean) => void;
  registerDemo: (data: RegisterInput) => void;
  enterQuickDemo: () => void;
  logout: () => void;
}

const DEMO_STUDENT: UserProfile = {
  id: 'student-demo-01',
  fullName: 'Amina Tariq',
  email: 'amina.tariq@university.edu',
  preferredLanguage: 'en',
  accessibilityPresetNote: 'Screen-reader & keyboard friendly mode active',
  isDemoUser: true,
  joinedAt: 'Fall Semester 2026',
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() =>
    loadLocalState<UserProfile | null>('demo_user_profile', null)
  );

  // Note: Passwords are validated in form state only and NEVER stored in localStorage.
  const loginDemo = useCallback((email: string, rememberMe: boolean) => {
    const cleanEmail = email.trim().toLowerCase();
    const derivedName = cleanEmail
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());

    const profile: UserProfile = {
      id: `student-${Date.now()}`,
      fullName: derivedName || 'University Student',
      email: cleanEmail,
      preferredLanguage: 'en',
      isDemoUser: true,
      joinedAt: 'Active Session',
    };
    setUser(profile);
    if (rememberMe) {
      saveLocalState('demo_user_profile', profile);
    } else {
      removeLocalState('demo_user_profile');
    }
  }, []);

  const registerDemo = useCallback((data: RegisterInput) => {
    const profile: UserProfile = {
      id: `student-${Date.now()}`,
      fullName: data.fullName.trim(),
      email: data.email.trim().toLowerCase(),
      preferredLanguage: data.preferredLanguage,
      accessibilityPresetNote: data.accessibilityPresetNote,
      isDemoUser: true,
      joinedAt: 'Just Joined',
    };
    setUser(profile);
    saveLocalState('demo_user_profile', profile);
  }, []);

  const enterQuickDemo = useCallback(() => {
    setUser(DEMO_STUDENT);
    saveLocalState('demo_user_profile', DEMO_STUDENT);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    removeLocalState('demo_user_profile');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loginDemo,
        registerDemo,
        enterQuickDemo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
