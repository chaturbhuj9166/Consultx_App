import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { setUnauthorizedHandler } from '../api/client';
import { clearSession, getStoredUser, getToken, saveSession } from '../services/storage';
import { currentUserRequest, loginRequest, registerRequest } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [bootstrapping, setBootstrapping] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    setUnauthorizedHandler(async () => {
      await clearSession();
      setUser(null);
    });

    const restore = async () => {
      try {
        const [storedUser, token] = await Promise.all([getStoredUser(), getToken()]);
        if (!storedUser || !token) {
          await clearSession();
          setUser(null);
          return;
        }

        const session = await currentUserRequest();
        setUser(session.user);
      } catch (error) {
        await clearSession();
        setUser(null);
      } finally {
        setBootstrapping(false);
      }
    };

    restore();
  }, []);

  const login = async (username, password) => {
    setAuthLoading(true);
    try {
      const session = await loginRequest(username, password);
      await saveSession(session);
      setUser(session.user);
      Alert.alert('Welcome', 'Login successful.');
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (username, password) => {
    setAuthLoading(true);
    try {
      const session = await registerRequest(username, password);
      await saveSession(session);
      setUser(session.user);
      Alert.alert('Welcome', 'Account created successfully.');
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    await clearSession();
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, bootstrapping, authLoading, login, register, logout }),
    [user, bootstrapping, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
