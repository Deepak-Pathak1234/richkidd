import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchMeApi,
  loginApi,
  logoutApi,
  registerApi,
  updateProfileApi,
} from '../services/api';
import { extractApiError } from '../services/http';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const refreshUser = useCallback(async () => {
    try {
      const data = await fetchMeApi();
      setUser(data.user || null);
      return data.user || null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (credentials) => {
    setAuthError('');
    try {
      const data = await loginApi(credentials);
      setUser(data.user);
      return { ok: true, user: data.user };
    } catch (err) {
      const msg = extractApiError(err, 'Login failed.');
      setAuthError(msg);
      return { ok: false, error: msg };
    }
  };

  const register = async (payload) => {
    setAuthError('');
    try {
      const data = await registerApi(payload);
      setUser(data.user);
      return { ok: true, user: data.user };
    } catch (err) {
      const msg = extractApiError(err, 'Registration failed.');
      setAuthError(msg);
      return { ok: false, error: msg };
    }
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      setUser(null);
      setAuthError('');
    }
  };

  const updateProfile = async (payload) => {
    const data = await updateProfileApi(payload);
    setUser(data.user);
    return data.user;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        loading,
        authError,
        setAuthError,
        login,
        register,
        logout,
        updateProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
