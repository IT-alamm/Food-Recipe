import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('recipe_current_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const register = (name, email, password) => {
    try {
      const storedUsers = localStorage.getItem('recipe_users');
      const usersList = storedUsers ? JSON.parse(storedUsers) : [];

      const userExists = usersList.some((u) => u.email === email);
      if (userExists) {
        throw new Error('User already exists with this email.');
      }

      const newUser = { id: Date.now().toString(), name, email, password };
      usersList.push(newUser);
      localStorage.setItem('recipe_users', JSON.stringify(usersList));

      // Auto login after register
      const { password: _, ...userSession } = newUser;
      localStorage.setItem('recipe_current_user', JSON.stringify(userSession));
      setUser(userSession);
      return true;
    } catch (error) {
      throw error;
    }
  };

  const login = (email, password) => {
    try {
      const storedUsers = localStorage.getItem('recipe_users');
      const usersList = storedUsers ? JSON.parse(storedUsers) : [];

      const foundUser = usersList.find((u) => u.email === email && u.password === password);
      if (!foundUser) {
        throw new Error('Invalid email or password.');
      }

      const { password: _, ...userSession } = foundUser;
      localStorage.setItem('recipe_current_user', JSON.stringify(userSession));
      setUser(userSession);
      return true;
    } catch (error) {
      throw error;
    }
  };

  const loginAsGuest = () => {
    const guestUser = { id: 'guest-' + Date.now(), name: 'Guest User', email: 'guest@example.com' };
    localStorage.setItem('recipe_current_user', JSON.stringify(guestUser));
    setUser(guestUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('recipe_current_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loginAsGuest }}>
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
