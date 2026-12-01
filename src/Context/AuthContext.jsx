/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { container } from "../composition/container.js";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const authService = container.authService;
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(authService.isConfigured);

  useEffect(() => {
    if (!authService.isConfigured) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = authService.subscribe((user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [authService]);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        isAuthConfigured: authService.isConfigured,
        authService,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };
