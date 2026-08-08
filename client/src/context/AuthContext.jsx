import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("savi_admin_user");
    return saved ? JSON.parse(saved) : {
      name: "Ananya Desai",
      email: "admin@savi.com",
      role: "Admin",
      department: "Executive & Merchandising",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    };
  });
  const [token, setToken] = useState(() => localStorage.getItem("savi_admin_token") || "demo_jwt_token_2026");

  const login = async (email, password) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem("savi_admin_user", JSON.stringify(data.user));
        localStorage.setItem("savi_admin_token", data.token);
        return { success: true };
      }
    } catch (e) {}

    // Dev fallback login for quick testing
    const roleMap = {
      "admin@savi.com": "Admin",
      "manager@savi.com": "Manager",
      "staff@savi.com": "Staff",
      "support@savi.com": "Support",
    };
    const role = roleMap[email] || "Admin";
    const newUser = {
      name: email.split("@")[0].toUpperCase() + " User",
      email,
      role,
      department: `${role} Operations`,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    };
    setUser(newUser);
    setToken("demo_token_" + Date.now());
    localStorage.setItem("savi_admin_user", JSON.stringify(newUser));
    localStorage.setItem("savi_admin_token", "demo_token_" + Date.now());
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("savi_admin_user");
    localStorage.removeItem("savi_admin_token");
  };

  const hasPermission = (allowedRoles) => {
    if (!user) return false;
    if (user.role === "Admin") return true;
    return allowedRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
