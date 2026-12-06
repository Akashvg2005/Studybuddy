import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

export function AuthModal({
  isOpen,
  user,
  authEnabled,
  onClose,
  onGoogleSignIn,
  onEmailAuth,
  onSignOut,
}) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onEmailAuth({ mode, name: name.trim(), email: email.trim(), password });
      onClose();
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setBusy(true);
    try {
      await onGoogleSignIn();
      onClose();
    } catch (err) {
      setError(err.message || "Google sign-in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="authModalHeading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="anim-backdrop fixed inset-0 z-50 bg-[#201d18]/25 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="anim-modal w-full max-w-[390px] bg-[#fffdf8] border border-[#e4ddcf] rounded-[28px] shadow-warm-lg p-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2
              id="authModalHeading"
              className="font-heading text-[22px] font-semibold text-[#201d18]"
            >
              {user ? "Your account" : "Welcome to StudyBuddy"}
            </h2>
            <p className="text-[13px] text-[#5c564b] mt-0.5">
              {user
                ? "Your notes and quizzes sync privately to Firebase."
                : "Sign in to sync your 3D map, notes, and quiz mastery."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-full flex items-center justify-center text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {user ? (
          <div className="space-y-4">
            <div className="rounded-[16px] bg-[#efeae0] p-4 flex items-center gap-3">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-[#e4ddcf]"
                />
              ) : (
                <span className="w-11 h-11 rounded-full bg-[#201d18] text-[#fffdf8] flex items-center justify-center font-semibold">
                  {(user.displayName || user.email || "S").charAt(0).toUpperCase()}
                </span>
              )}
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-[#201d18] truncate">
                  {user.displayName || "Learner"}
                </div>
                <div className="text-[12.5px] text-[#5c564b] truncate">
                  {user.email}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={async () => {
                await onSignOut();
                onClose();
              }}
              className="w-full min-h-[44px] rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium hover:bg-[#353028] transition-colors cursor-pointer"
            >
              Sign out
            </button>
          </div>
        ) : !authEnabled ? (
          <div className="space-y-4">
            <p className="text-[13.5px] text-[#5c564b]">
              Firebase Authentication is disabled in this local environment.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium cursor-pointer"
            >
              Continue locally
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Pill segmented tabs */}
            <div
              role="tablist"
              className="grid grid-cols-2 p-1 rounded-full bg-[#efeae0] border border-[#e4ddcf]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className={`min-h-[38px] rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  mode === "login"
                    ? "bg-[#fffdf8] text-[#201d18] shadow-warm"
                    : "text-[#5c564b] hover:text-[#201d18]"
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "register"}
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className={`min-h-[38px] rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  mode === "register"
                    ? "bg-[#fffdf8] text-[#201d18] shadow-warm"
                    : "text-[#5c564b] hover:text-[#201d18]"
                }`}
              >
                Register
              </button>
            </div>

            {/* Continue with Google */}
            <button
              type="button"
              disabled={busy}
              onClick={handleGoogle}
              className="w-full min-h-[44px] px-4 rounded-full bg-[#fffdf8] border border-[#e4ddcf] hover:border-[#c4552b] text-[13.5px] font-medium text-[#201d18] flex items-center justify-center gap-2.5 shadow-warm transition-colors cursor-pointer disabled:opacity-60"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.8-5.4 3.8-3.3 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"
                />
                <path
                  fill="#34A853"
                  d="M3.6 7.4l3.2 2.3C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.6 7.4z"
                />
                <path
                  fill="#FBBC05"
                  d="M12 21.5c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-3.8 0-5.1-2.5-5.4-3.8l-3.2 2.5c1.5 3 4.7 5 8.6 5z"
                />
                <path
                  fill="#4285F4"
                  d="M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.5-2.1 3.1l2.9 2.4c1.7-1.6 2.9-4.1 2.9-7.8z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="flex items-center gap-3 text-[12px] text-[#8d8577]">
              <span className="h-px flex-1 bg-[#e4ddcf]" />
              <span>or use email</span>
              <span className="h-px flex-1 bg-[#e4ddcf]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === "register" && (
                <label className="block space-y-1">
                  <span className="text-[12.5px] font-medium text-[#5c564b]">
                    Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#efeae0] border border-[#e4ddcf] text-[14px] text-[#201d18] focus:bg-[#fffdf8] focus:border-[#c4552b] focus:outline-none"
                  />
                </label>
              )}

              <label className="block space-y-1">
                <span className="text-[12.5px] font-medium text-[#5c564b]">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#efeae0] border border-[#e4ddcf] text-[14px] text-[#201d18] focus:bg-[#fffdf8] focus:border-[#c4552b] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[12.5px] font-medium text-[#5c564b]">
                  Password
                </span>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#efeae0] border border-[#e4ddcf] text-[14px] text-[#201d18] focus:bg-[#fffdf8] focus:border-[#c4552b] focus:outline-none"
                />
              </label>

              {error && (
                <div
                  role="alert"
                  className="rounded-[12px] bg-[#f6e3d9] border border-[#c4552b]/40 px-3 py-2 text-[12.5px] text-[#c4552b]"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full min-h-[44px] rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium hover:bg-[#353028] transition-colors cursor-pointer disabled:opacity-60"
              >
                {busy
                  ? "Please wait..."
                  : mode === "register"
                    ? "Create account"
                    : "Sign in"}
              </button>
            </form>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] rounded-full text-[13px] font-medium text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18] transition-colors cursor-pointer"
            >
              Not now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
