import { useState } from "react";
import { workshopService } from "../service";

const WORKSHOP_TYPES = [
  { id: 1, name: "Python", terms: "Minimum 30 participants required. Lab with internet access is mandatory." },
  { id: 2, name: "Scilab", terms: "Participants must have basic knowledge of mathematics. Lab required." },
  { id: 3, name: "DWSIM", terms: "For chemical engineering departments only. Minimum 20 participants." },
  { id: 4, name: "OpenFOAM", terms: "Linux systems required. Minimum 15 participants with CFD background." },
  { id: 5, name: "eSim", terms: "For electronics and electrical engineering departments. Minimum 25 participants." },
  { id: 6, name: "OSDAG", terms: "For civil and structural engineering students. Minimum 20 participants." },
  { id: 7, name: "Oscad", terms: "Electronics background preferred. Minimum 20 participants." },
  { id: 8, name: "Advanced Python", terms: "Basic Python knowledge required. Minimum 25 participants." },
];

function getMinDate() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().split("T")[0];
}
function getMaxDate() {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().split("T")[0];
}

export default function ProposeWorkshopPage({ user, navigate, showToast, params }) {
  const preId = params?.preSelected || "";
  const [form, setForm] = useState({ workshop_type: preId ? String(preId) : "", date: "", tnc: false });
  const [showTnc, setShowTnc] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [err, setErr] = useState("");

  if (!user) {
    return (
      <div className="auth-wrap">
        <div className="auth-card">
          <div className="auth-card-top">
            <h2>Sign in required</h2>
            <p>You need to be logged in to propose a workshop.</p>
          </div>
          <div className="auth-card-body" style={{ textAlign: "center" }}>
            <button className="btn btn-primary btn-lg" onClick={() => navigate("login")}>
              Sign In
            </button>
            <div style={{ marginTop: ".75rem", fontSize: ".85rem", color: "var(--text-muted)" }}>
              Don't have an account?{" "}
              <a onClick={() => navigate("register")}>Register here</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const selectedType = WORKSHOP_TYPES.find(w => String(w.id) === form.workshop_type);

  const handle = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.workshop_type) { setErr("Please select a workshop type."); return; }
    if (!form.date) { setErr("Please select a date."); return; }
    if (!form.tnc) { setErr("You must accept the terms and conditions."); return; }
    setErr("");
    
    // Save to persistence
    workshopService.addWorkshop({
      workshop_type: selectedType.name,
      date: form.date
    }, user);

    setSubmitted(true);
    showToast("Workshop proposed successfully! Awaiting instructor assignment.", "success");
  };

  if (submitted) {
    return (
      <div className="page page-md">
        <div className="card" style={{ textAlign: "center", padding: "3rem 2rem" }}>
          <div style={{ margin: "0 auto 1.25rem", width: 60, height: 60, borderRadius: "50%", background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 style={{ fontFamily: "var(--font-alt)", fontWeight: 800, color: "var(--navy)", marginBottom: ".5rem", letterSpacing: "-.02em" }}>
            Workshop Proposed!
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.75rem", maxWidth: 420, margin: "0 auto 1.75rem" }}>
            Your proposal for <strong>{selectedType?.name}</strong> has been submitted.
            An instructor will be assigned soon and you'll be notified by email.
          </p>
          <div style={{ display: "flex", gap: ".75rem", justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={() => navigate("workshop-status")}>
              Track Status
            </button>
            <button className="btn btn-ghost" onClick={() => { setSubmitted(false); setForm({ workshop_type: "", date: "", tnc: false }); }}>
              Propose Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Propose a Workshop</h1>
      <p className="page-subtitle">Request a FOSSEE workshop at your institution</p>

      <div className="alert alert-info" style={{ marginBottom: "1.5rem" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16.5" r=".5" fill="currentColor"/>
        </svg>
        <span>
          Before proposing, please review the workshop details in{" "}
          <a onClick={() => navigate("workshop-types")}>Workshop Types</a>.
        </span>
      </div>

      <div className="propose-wrap">
        <div className="card">
          <div className="card-header">Proposal Form</div>
          <div className="card-body">
            {err && <div className="form-error">{err}</div>}
            <form onSubmit={submit}>
              <div className="form-group">
                <label className="form-label required">Workshop Type</label>
                <select
                  className="form-control"
                  name="workshop_type"
                  value={form.workshop_type}
                  onChange={handle}
                >
                  <option value="">Select a workshop...</option>
                  {WORKSHOP_TYPES.map(w => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label required">Proposed Date</label>
                <input
                  className="form-control"
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handle}
                  min={getMinDate()}
                  max={getMaxDate()}
                />
                <div style={{ fontSize: ".78rem", color: "var(--text-muted)", marginTop: ".3rem" }}>
                  Date must be at least 3 days from today, weekends excluded where possible.
                </div>
              </div>

              {/* Terms */}
              {selectedType && (
                <div
                  className="alert alert-warning"
                  style={{ marginBottom: "1rem", cursor: "pointer" }}
                  onClick={() => setShowTnc(t => !t)}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                  </svg>
                  <span>
                    <strong>Terms &amp; Conditions</strong> — click to {showTnc ? "hide" : "view"}
                  </span>
                </div>
              )}
              {showTnc && selectedType && (
                <div
                  style={{
                    background: "var(--surface2)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    padding: ".85rem 1rem",
                    fontSize: ".88rem",
                    marginBottom: "1rem",
                    color: "var(--text-mid)",
                  }}
                >
                  {selectedType.terms}
                </div>
              )}

              <div className="form-group">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    name="tnc"
                    checked={form.tnc}
                    onChange={handle}
                  />
                  I have read and accept the terms and conditions
                </label>
              </div>

              <div style={{ display: "flex", gap: ".75rem" }}>
                <button type="submit" className="btn btn-success">
                  Submit Proposal
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => navigate("home")}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
