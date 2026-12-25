import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import LoginModal, { type Credentials }  from "../../pages/LogIn";

interface User {
  name: string;
}

interface AuthContextValue {
  user: User | null;
  openLogin: (onSuccess?: () => void) => void;
  logout: () => void;
}

/* ---------- Mock backend: replace these three functions later ---------- */
const STORAGE_KEY = "vastra_user";

function readUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
  } catch {
    return null;
  }
}

// Accepts any email/username and password. The password is never stored.
async function loginRequest({ identifier, remember }: Credentials): Promise<User> {
  const user = { name: identifier };
  if (remember) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

async function logoutRequest(): Promise<void> {
  localStorage.removeItem(STORAGE_KEY);
}
/* --------------------------------------------------------------------- */

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readUser);
  const [isLoginOpen, setLoginOpen] = useState(false);
  const afterLogin = useRef<(() => void) | undefined>(undefined);

  const openLogin = (onSuccess?: () => void) => {
    afterLogin.current = onSuccess;
    setLoginOpen(true);
  };

  const closeLogin = () => {
    afterLogin.current = undefined;
    setLoginOpen(false);
  };

  const signIn = async (credentials: Credentials) => {
    setUser(await loginRequest(credentials));
    const next = afterLogin.current;
    closeLogin();
    next?.();
  };

  const logout = async () => {
    await logoutRequest();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, openLogin, logout }}>
      {children}
      <LoginModal
        open={isLoginOpen}
        onClose={closeLogin}
        onSubmit={signIn}
        onGoogleLogin={() => signIn({ identifier: "Google user", password: "", remember: true })}
      />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}