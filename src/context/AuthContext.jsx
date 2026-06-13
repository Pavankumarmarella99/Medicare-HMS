import { createContext, useContext, useState } from "react";
import { lsGet, lsSet, lsRemove } from "../utils/storage";
import { LS_KEYS } from "../constants";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => lsGet(LS_KEYS.USER, null));

  const login = (userData) => {
    setUser(userData);
    lsSet(LS_KEYS.USER, userData);
  };

  const logout = () => {
    setUser(null);
    lsRemove(LS_KEYS.USER);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
