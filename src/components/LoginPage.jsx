import { useState } from "react";

export default function LoginPage({ onLogin, navigate }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");
  const [show, setShow] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setErr("Please fill in both fields.");
      return;
    }
    setErr("");
    onLogin(form);
  };

  return (
    <div className="auth-wrap">
      {/* Left decorative panel */}
      <div className="auth-panel-left">
        <div className="auth-glow" />
        <div className="auth-left-content">
          <div className="auth-left-logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            FOSSEE <span>Workshops</span>
          </div>

          <h2 className="auth-left-heading">
            India's largest<br />
            <em>free</em> software<br />
            education platform
          </h2>
          <p className="auth-left-sub">
            Join thousands of coordinators connecting their institutions
            with free, expert-led workshops.
          </p>

          <div className="auth-features">
            {[
              "Workshop booking & status tracking",
              "Real-time coordinator updates",
              "Multi-state activity dashboard",
              "Completely free — no hidden costs",
            ].map((f) => (
              <div className="auth-feature" key={f}>
                <span className="auth-feature-dot" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-panel-right">
        <div className="auth-form-wrap">
          <h1 className="auth-form-title">Welcome back</h1>
          <p className="auth-form-sub">
            Sign in to your FOSSEE Workshops account to continue.
          </p>

          {err && <div className="form-error">{err}</div>}

          <form onSubmit={submit}>
            <div className="form-group">
              <label className="form-label required">Username</label>
              <input
                className="form-control"
                name="username"
                value={form.username}
                onChange={handle}
                placeholder="Enter your username"
                autoComplete="username"
                id="login-username"
              />
            </div>
            <div className="form-group">
              <label className="form-label required" style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Password</span>
                <a onClick={() => {}} style={{ fontWeight: 500, fontSize: ".8rem" }}>
                  Forgot password?
                </a>
              </label>
              <div style={{ position: "relative" }}>
                <input
                  className="form-control"
                  type={show ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handle}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  id="login-password"
                  style={{ paddingRight: "2.75rem" }}
                />
                <button
                  type="button"
                  onClick={() => setShow(s => !s)}
                  style={{
                    position: "absolute", right: ".75rem", top: "50%",
                    transform: "translateY(-50%)", background: "none",
                    border: "none", color: "var(--text-muted)", cursor: "pointer",
                    display: "flex", alignItems: "center", padding: "2px",
                  }}
                  title={show ? "Hide password" : "Show password"}
                >
                  {show ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              id="login-submit"
              style={{ width: "100%", justifyContent: "center", marginTop: ".25rem" }}
            >
              Sign In
            </button>
          </form>

          <div className="auth-links" style={{ marginTop: "1.5rem" }}>
            Don't have an account?{" "}
            <a onClick={() => navigate("register")}>Create one free</a>
          </div>
        </div>
      </div>
    </div>
  );
}
