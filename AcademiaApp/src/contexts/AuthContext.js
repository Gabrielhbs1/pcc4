import React, { createContext, useState } from 'react';

export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  async function signIn(userData) {
    setUser(userData);
  }

  async function signOut() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signed: !!user, signIn, signOut, loading: false }}>
      {children}
    </AuthContext.Provider>
  );
};