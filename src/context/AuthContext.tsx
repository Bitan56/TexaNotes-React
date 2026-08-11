import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { User } from '../types';
import { BACKEND_URL } from '../config';

interface AuthContextType {
  userName: string | null;
  currentUser: User | null;
  credits: number;
  loading: boolean;
  login: (username: string) => void;
  logout: () => void;
  refreshCredits: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userName, setUserName] = useState<string | null>(() => {
    return localStorage.getItem('userName') || localStorage.getItem('username') || null;
  });
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [credits, setCredits] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchUser = useCallback(async () => {
    if (!userName) {
      setCurrentUser(null);
      setCredits(0);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/users/getusers`);
      if (response.ok) {
        const result = await response.json();
        const users: User[] = result.data ? result.data : result;
        const found = users.find(u => u.userName === userName || u.username === userName);
        if (found) {
          setCurrentUser(found);
          if (found.credits !== undefined) {
            setCredits(found.credits);
          }
        }
      }
    } catch (error) {
      console.error('Failed to fetch current user context:', error);
    } finally {
      setLoading(false);
    }
  }, [userName]);

  const fetchCredits = useCallback(async () => {
    if (!userName || !currentUser?._id) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${BACKEND_URL}/api/user/credits/${currentUser._id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      if (response.ok) {
        const data = await response.json();
        if (data.credits !== undefined) {
          setCredits(data.credits);
          setCurrentUser(prev => prev ? { ...prev, credits: data.credits } : null);
        }
      }
    } catch (error) {
      console.error('Failed to fetch credits:', error);
    }
  }, [userName, currentUser?._id]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = (newUserName: string) => {
    localStorage.setItem('userName', newUserName);
    setUserName(newUserName);
  };

  const logout = () => {
    localStorage.removeItem('userName');
    localStorage.removeItem('username');
    localStorage.removeItem('token');
    setUserName(null);
    setCurrentUser(null);
    setCredits(0);
  };

  return (
    <AuthContext.Provider
      value={{
        userName,
        currentUser,
        credits,
        loading,
        login,
        logout,
        refreshCredits: fetchCredits,
        refreshUser: fetchUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
