import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [isLogin, setIsLogin] = useState(() => localStorage.getItem('isLogin') === 'true');
  const [useremail, setUserEmail] = useState(() => localStorage.getItem('useremail') || "");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(useremail === 'admin@gmail.com');
  }, [useremail]);

  const login = (email) => {
    localStorage.setItem('isLogin', 'true');
    localStorage.setItem('useremail', email);
    setUserEmail(email);
    setIsLogin(true);
  };

  const logout = () => {
    localStorage.setItem('isLogin', 'false');
    localStorage.removeItem('useremail');
    setUserEmail("");
    setIsLogin(false);
  };

  const value = useMemo(() => ({ isLogin, isAdmin, useremail, login, logout }), [isLogin, isAdmin, useremail]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}


