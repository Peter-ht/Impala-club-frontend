import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

const MESSAGES = {
  "auth/invalid-credential": "Wrong email or password.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/email-already-in-use": "An account already exists for this email. Try signing in.",
  "auth/operation-not-allowed": "Email and password accounts are not enabled for this Firebase project.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed": "Network problem. Check your connection.",
  "auth/weak-password": "Choose a password with at least 6 characters.",
};
const messageFor = (err) => MESSAGES[err.code] ?? "Something went wrong. Try again.";

const input = "min-h-11 w-full rounded-xl bg-white px-3.5 text-black";

export default function Login() {
  const { user, loading, login, signUp, resetPassword } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [creatingAccount, setCreatingAccount] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return null;
  if (user) return <Navigate to={location.state?.from?.pathname ?? "/"} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (creatingAccount) {
        await signUp(email.trim(), password);
      } else {
        await login(email.trim(), password);
      }
    } catch (err) {
      setError(messageFor(err));
    } finally {
      setBusy(false);
    }
  };

  const forgot = async () => {
    setNotice("");
    if (!email.trim()) return setError("Enter your email above first.");
    try {
      await resetPassword(email.trim());
      setError("");
      setNotice("If that email has an account, a reset link is on its way.");
    } catch (err) {
      setError(messageFor(err));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-6 text-black">
      <form
        onSubmit={submit}
        className="w-full max-w-md space-y-5 rounded-2xl bg-black p-8 text-white shadow-[0_0_48px_rgba(190,242,100,0.28)]"
      >
        <div>
          <h1 className="text-xl font-bold">Impala CasaVera</h1>
          <p className="text-[13px] text-gray-400">
            {creatingAccount ? "Create an account to manage the club" : "Sign in to manage the club"}
          </p>
        </div>

        {error && <p className="rounded-md bg-white p-2 text-sm text-black">{error}</p>}
        {notice && <p className="text-sm text-lime-300">{notice}</p>}

        <label className="flex flex-col gap-1 text-sm text-gray-300">
          Email
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} required />
        </label>
        <label className="flex flex-col gap-1 text-sm text-gray-300">
          Password
          <input
            type="password"
            autoComplete={creatingAccount ? "new-password" : "current-password"}
            minLength={creatingAccount ? 6 : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={input}
            required
          />
        </label>

        <Button type="submit" className="w-full" disabled={busy}>
          {busy
            ? creatingAccount ? "Creating account…" : "Signing in…"
            : creatingAccount ? "Create account" : "Sign in"}
        </Button>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setCreatingAccount((current) => !current);
            setError("");
            setNotice("");
          }}
          className="min-h-11 cursor-pointer text-sm text-lime-300 underline disabled:opacity-50"
        >
          {creatingAccount ? "Already have an account? Sign in" : "Need an account? Sign up"}
        </button>
        {!creatingAccount && (
          <button type="button" onClick={forgot} className="min-h-11 cursor-pointer text-sm text-lime-300 underline">
            Forgot password?
          </button>
        )}
      </form>
    </div>
  );
}