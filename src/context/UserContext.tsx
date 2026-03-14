import React, { createContext, useContext, useState, useEffect } from 'react';
import { createSession, validateSession } from '@/services/api';

interface UserContextType {
  userName: string;
  sessionId: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (name: string) => Promise<{ sessionId: string; userName: string }>;
  logout: () => void;
  setUserName: (name: string) => void;
}

const UserContext = createContext<UserContextType | null>(null);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [userName, setUserName] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const storedSessionId = localStorage.getItem('inventory_session_id');
      const storedUserName = localStorage.getItem('inventory_user_name');

      if (storedSessionId && storedUserName) {
        try {
          const sessionData = await validateSession(storedSessionId);
          if (sessionData.isValid) {
            setSessionId(storedSessionId);
            setUserName(storedUserName);
            setIsAuthenticated(true);
          } else {
            localStorage.removeItem('inventory_session_id');
            localStorage.removeItem('inventory_user_name');
          }
        } catch {
          localStorage.removeItem('inventory_session_id');
          localStorage.removeItem('inventory_user_name');
        }
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  const login = async (name: string) => {
    setIsLoading(true);
    try {
      const sessionData = await createSession(name);
      setSessionId(sessionData.sessionId);
      setUserName(name);
      setIsAuthenticated(true);
      localStorage.setItem('inventory_session_id', sessionData.sessionId);
      localStorage.setItem('inventory_user_name', name);
      return sessionData;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setSessionId(null);
    setUserName('');
    setIsAuthenticated(false);
    localStorage.removeItem('inventory_session_id');
    localStorage.removeItem('inventory_user_name');
  };

  useEffect(() => {
    const handleAuthRequired = () => logout();
    window.addEventListener('auth-required', handleAuthRequired);
    return () => window.removeEventListener('auth-required', handleAuthRequired);
  }, []);

  return (
    <UserContext.Provider
      value={{ userName, sessionId, isAuthenticated, isLoading, login, logout, setUserName }}
    >
      {children}
    </UserContext.Provider>
  );
};
