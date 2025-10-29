// Simple auth context: stores user in localStorage and simulates async actions.
import { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext(undefined);
export function AuthProvider({
  children
}) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse stored user:", error);
        localStorage.removeItem("user");
      }
    }
    setIsLoading(false);
  }, []);
  const login = async (email, password) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      // Check if user exists in localStorage
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const foundUser = users.find(u => u.email === email && u.password === password);
      if (!foundUser) {
        throw new Error("Invalid email or password");
      }
      const {
        password: _,
        ...userWithoutPassword
      } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem("user", JSON.stringify(userWithoutPassword));
    } finally {
      setIsLoading(false);
    }
  };
  const register = async (email, password, firstName, lastName) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      if (users.some(u => u.email === email)) {
        throw new Error("Email already registered");
      }
      const newUser = {
        id: Date.now().toString(),
        email,
        password,
        firstName,
        lastName,
        phone: "",
        bio: ""
      };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      const {
        password: _,
        ...userWithoutPassword
      } = newUser;
      setUser(userWithoutPassword);
      localStorage.setItem("user", JSON.stringify(userWithoutPassword));
    } finally {
      setIsLoading(false);
    }
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };
  const updateProfile = async updates => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      if (!user) throw new Error("No user logged in");
      const updatedUser = {
        ...user,
        ...updates
      };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      // Update in users list
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const userIndex = users.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = {
          ...users[userIndex],
          ...updates
        };
        localStorage.setItem("users", JSON.stringify(users));
      }
    } finally {
      setIsLoading(false);
    }
  };
  const changePassword = async (currentPassword, newPassword) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      if (!user) throw new Error("No user logged in");
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const userIndex = users.findIndex(u => u.id === user.id);
      if (userIndex === -1 || users[userIndex].password !== currentPassword) {
        throw new Error("Current password is incorrect");
      }
      users[userIndex].password = newPassword;
      localStorage.setItem("users", JSON.stringify(users));
    } finally {
      setIsLoading(false);
    }
  };
  return <AuthContext.Provider value={{
    user,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    changePassword
  }}>
      {children}
    </AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}