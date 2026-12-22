import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Auth({ mode = "login" }) {
  const signup = mode === "signup";
  const [form, setForm] = useState({ name: "", email: "", password: "" }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const { login, signup: register } = useAuth();
  const navigate = useNavigate(),
    location = useLocation();
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await (signup
        ? register(form)
        : login({ email: form.email, password: form.password }));
      navigate(location.state?.from || "/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-layout">
      <div className="auth-art">
        <div className="eyebrow">A COMMUNITY OF CURIOUS MINDS</div>
        <h2>
          Every great idea
          <br />
          starts with a <em>story.</em>
        </h2>
        <p>Read deeply. Think freely. Share generously.</p>
        <div className="auth-quote">
          “There is no greater agony than bearing an untold story inside you.”
          <small>— Maya Angelou</small>
        </div>
      </div>
      <div className="auth-panel">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <BookOpen size={19} />
          </span>{" "}
          ink<span>well.</span>
        </Link>
        <div className="auth-form-wrap">
          <div className="eyebrow">
            {signup ? "YOUR NEXT CHAPTER" : "WELCOME BACK"}
          </div>
          <h1>{signup ? "Create your account" : "Good to see you."}</h1>
          <p>
            {signup
              ? "Join a community built around ideas and stories."
              : "Pick up where your curiosity left off."}
          </p>
          <form onSubmit={submit}>
            {signup && (
              <label>
                Your name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Morgan"
                />
              </label>
            )}
            <label>
              Email address
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Password
              <input
                required
                minLength={6}
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="At least 6 characters"
              />
            </label>
            {error && <div className="form-error">{error}</div>}
            <button disabled={busy} className="button button-dark button-full">
              {busy ? "Please wait…" : signup ? "Create account" : "Log in"}{" "}
              <ArrowRight size={17} />
            </button>
          </form>
          <div className="auth-switch">
            {signup ? "Already have an account?" : "New to InkWell?"}{" "}
            <Link to={signup ? "/login" : "/signup"}>
              {signup ? "Log in" : "Create an account"}
            </Link>
          </div>
          {!signup && (
            <div className="demo-hint">
              Demo admin: admin@inkwell.dev · Password123!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
