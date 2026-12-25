import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";

export interface Credentials {
  identifier: string;
  password: string;
  remember: boolean;
}

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (credentials: Credentials) => void;
  onGoogleLogin?: () => void;
}

const inputClass =
  "peer w-full rounded-2xl border border-white/15 bg-white/5 px-4 pb-2 pt-6 text-base text-white " +
  "outline-none transition duration-300 hover:border-amber-200/50 hover:bg-white/10 " +
  "focus:border-amber-300 focus:bg-white/10 focus:ring-4 focus:ring-amber-300/15";

const labelClass =
  "pointer-events-none absolute left-4 top-2 text-xs text-amber-200/80 transition-all " +
  "peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 " +
  "peer-focus:top-2 peer-focus:text-xs peer-focus:text-amber-200";

export default function LoginModal({ open, onClose, onSubmit, onGoogleLogin }: LoginModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const identifierRef = useRef<HTMLInputElement>(null);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // A native modal <dialog> traps focus, closes on Escape and disables the page behind it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;
    dialog.showModal();
    identifierRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      setPassword("");
      setShowPassword(false);
    };
  }, [open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.({ identifier: identifier.trim(), password, remember });
  };

  const handleOutsideClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      aria-labelledby="login-title"
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent p-0 backdrop:bg-stone-950/40 backdrop:backdrop-blur-md"
    >
      <div onClick={handleOutsideClick} className="flex min-h-full items-center justify-center p-4">
        {/* Gradient border */}
        <div className="animate-pop relative w-full max-w-md rounded-[2rem] bg-linear-to-br from-amber-200/70 via-white/10 to-rose-400/60 p-px shadow-2xl shadow-black/50 motion-reduce:animate-none">
          <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-stone-950/75 px-6 py-9 text-white backdrop-blur-2xl sm:px-10">
            {/* Soft colour glows */}
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-rose-500/30 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-20 size-56 rounded-full bg-amber-400/25 blur-3xl" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close login"
              className="absolute right-4 top-4 z-10 grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 text-white/60 transition duration-300 hover:rotate-90 hover:border-amber-200/60 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-300"
            >
              ✕
            </button>

            <div className="relative">
              <header className="mb-7 text-center">
                <p className="font-display bg-linear-to-r from-amber-100 via-amber-300 to-rose-300 bg-clip-text pl-[0.35em] text-4xl font-semibold tracking-[0.35em] text-transparent">
                  VASTRA
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-white/45">Wear your story</p>
                <h2 id="login-title" className="font-display mt-6 text-3xl">
                  LogIn/SignUp
                </h2>
                <p className="mt-1 text-sm text-white/55">Sign in to finish shopping. Your picks are waiting.</p>
              </header>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    id="identifier"
                    type="text"
                    autoComplete="username"
                    ref={identifierRef}
                    required
                    placeholder=" "
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className={inputClass}
                  />
                  <label htmlFor="identifier" className={labelClass}>Email or username</label>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    placeholder=" "
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${inputClass} pr-16`}
                  />
                  <label htmlFor="password" className={labelClass}>Password</label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((shown) => !shown)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-white/50 transition hover:bg-white/10 hover:text-amber-200"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex cursor-pointer items-center gap-2 text-white/60 transition hover:text-white">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="size-4 accent-amber-400"
                    />
                    Remember me
                  </label>
                  <a href="/forgot-password" className="text-amber-200/80 underline-offset-4 transition hover:text-amber-200 hover:underline">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="group relative w-full cursor-pointer overflow-hidden rounded-2xl bg-linear-to-r from-amber-300 via-amber-400 to-rose-400 py-3.5 font-semibold tracking-wide text-stone-950 shadow-lg shadow-amber-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-rose-500/40 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
                >
                  <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/50 blur-sm transition-all duration-700 group-hover:left-[120%]" />
                  <span className="relative">
                    Continue <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </span>
                </button>
              </form>

              <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-white/40">
                <span className="h-px flex-1 bg-linear-to-r from-transparent to-white/25" />
                or
                <span className="h-px flex-1 bg-linear-to-l from-transparent to-white/25" />
              </div>

              <button
                type="button"
                onClick={onGoogleLogin}
                className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 py-3.5 font-medium transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-stone-900 hover:shadow-xl hover:shadow-white/10 focus-visible:outline-2 focus-visible:outline-amber-300"
              >
                {/* Placeholder mark: swap in Google's official "G" asset before launch */}
                <span aria-hidden className="grid size-6 place-items-center rounded-full bg-white text-sm font-bold text-stone-900 transition duration-300 group-hover:rotate-[360deg] group-hover:bg-stone-900 group-hover:text-white">
                  G
                </span>
                Continue with Google
              </button>

              <p className="mt-6 text-center text-sm text-white/50">
                New to Vastra?{" "}
                <a href="/signup" className="font-medium text-amber-200 underline-offset-4 hover:underline">
                  Create an account
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}