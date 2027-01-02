import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getApiErrorMessage, isNotifiedApiError } from "@/lib/api-error";
import { notifyError } from "@/lib/notifications";
import { getMe, logout } from "./auth.api";

type AuthContextType = {
  userId: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => Promise<void>;
  setUnauthenticated: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const data = await getMe();
        setUserId(data.userId);
      } catch (error) {
        setUserId(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      if (!isNotifiedApiError(error)) {
        notifyError(
          getApiErrorMessage(error, "Unable to log out. Please try again."),
        );
      }
      return;
    }

    setUserId(null);
    window.location.href = import.meta.env.VITE_FRONTEND_URL;
  };

  const handleUnauthenticated = () => {
    setUserId(null);
  };

  return (
    <AuthContext.Provider
      value={{
        userId,
        isAuthenticated: Boolean(userId),
        isLoading,
        logout: handleLogout,
        setUnauthenticated: handleUnauthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
