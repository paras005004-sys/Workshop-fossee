import { useState } from "react";

const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
  "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh",
];

export default function RegisterPage({ onRegister, navigate }) {
  const [form, setForm] = useState({
    title: "Mr", first_name: "", last_name: "", email: "", username: "",
    password: "", confirm_password: "", phone_number: "", institute: "",
    department: "", position: "coordinator", location: "", state: "",
  });
  const [err, setErr] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.first_name || !form.last_name || !form.email || !form.username || !form.password) {
      setErr("Please fill all required fields.");
      return;
    }
    if (form.password !== form.confirm_password) {
      setErr("Passwords do not match.");
      return;
    }
    if (form.password.length < 8) {
      setErr("Password must be at least 8 characters.");
      return;
    }
    setErr("");
    onRegister(form);
  };

  return (
    <div className="register-wrap">
      <div className="register-inner">
        <div className="register-header">
          <h1>Create your account</h1>
          <p>Register as a coordinator to propose FOSSEE workshops at your institution</p>
        </div>

        {/* Steps indicator */}
        <div className="register-steps">
          {["Personal Info", "Credentials", "Institution"].map((step, i) => (
            <div
              key={step}
              className={`register-step${i === 0 ? " done" : ""}`}
            >
              <span style={{
                width: 20, height: 20,
                borderRadius: "50%",
                background: i === 0 ? "var(--green)" : "var(--border)",
                color: i === 0 ? "#fff" : "var(--text-muted)",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                fontSize: ".73rem", fontWeight: 700, flexShrink: 0,
              }}>
                {i + 1}
              </span>
              {step}
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-body" style={{ padding: "2rem" }}>
            {err && <div className="form-error">{err}</div>}

            <form onSubmit={submit}>
              {/* Personal Info */}
              <p className="section-heading">Personal Information</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 2fr", gap: ".75rem", marginBottom: "1.1rem" }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label required">Title</label>
                  <select className="form-control" name="title" value={form.title} onChange={handle} id="reg-title">
                    {["Mr","Ms","Mrs","Dr","Prof"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label required">First Name</label>
                  <input className="form-control" name="first_name" value={form.first_name} onChange={handle} placeholder="e.g. Arjun" id="reg-first-name" />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label required">Last Name</label>
                  <input className="form-control" name="last_name" value={form.last_name} onChange={handle} placeholder="e.g. Sharma" id="reg-last-name" />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem" }}>
                <div className="form-group">
                  <label className="form-label required">Email</label>
                  <input className="form-control" type="email" name="email" value={form.email} onChange={handle} placeholder="you@institute.ac.in" id="reg-email" />
                </div>
                <div className="form-group">
                  <label className="form-label required">Phone Number</label>
                  <input className="form-control" name="phone_number" value={form.phone_number} onChange={handle} placeholder="10-digit mobile" id="reg-phone" />
                </div>
              </div>

              {/* Credentials */}
              <p className="section-heading" style={{ marginTop: ".5rem" }}>Account Credentials</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: ".75rem" }}>
                <div className="form-group">
                  <label className="form-label required">Username</label>
                  <input className="form-control" name="username" value={form.username} onChange={handle} placeholder="your_username" autoComplete="off" id="reg-username" />
                </div>
                <div className="form-group">
                  <label className="form-label required">Password</label>
                  <div style={{ position: "relative" }}>
                    <input
                      className="form-control"
                      type={showPass ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={handle}
                      placeholder="Min. 8 characters"
                      id="reg-password"
                      style={{ paddingRight: "2.5rem" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(s => !s)}
                      style={{
                        position: "absolute", right: ".7rem", top: "50%",
                        transform: "translateY(-50%)", background: "none",
                        border: "none", color: "var(--text-muted)", cursor: "pointer",
                        display: "flex", alignItems: "center",
                      }}
                    >
                      {showPass ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label required">Confirm Password</label>
                  <input className="form-control" type="password" name="confirm_password" value={form.confirm_password} onChange={handle} placeholder="Repeat password" id="reg-confirm-pass" />
                </div>
              </div>

              {/* Institution */}
              <p className="section-heading" style={{ marginTop: ".5rem" }}>Institution Details</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem" }}>
                <div className="form-group">
                  <label className="form-label required">Institute</label>
                  <input className="form-control" name="institute" value={form.institute} onChange={handle} placeholder="e.g. IIT Bombay" id="reg-institute" />
                </div>
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <input className="form-control" name="department" value={form.department} onChange={handle} placeholder="e.g. Computer Science" id="reg-dept" />
                </div>
                <div className="form-group">
                  <label className="form-label">City / Location</label>
                  <input className="form-control" name="location" value={form.location} onChange={handle} placeholder="e.g. Mumbai" id="reg-city" />
                </div>
                <div className="form-group">
                  <label className="form-label required">State</label>
                  <select className="form-control" name="state" value={form.state} onChange={handle} id="reg-state">
                    <option value="">Select state...</option>
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", gap: ".85rem", marginTop: ".75rem", justifyContent: "flex-end" }}>
                <button type="button" className="btn btn-ghost btn-lg" onClick={() => navigate("login")} id="reg-cancel">
                  Already have an account?
                </button>
                <button type="submit" className="btn btn-primary btn-lg" id="reg-submit">
                  Create Account →
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
