import { useState } from "react";

const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
  "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh",
];

export default function ViewProfilePage({ user, params, navigate, showToast }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user ? { ...user.profile, first_name: user.first_name, last_name: user.last_name, email: user.email } : {});

  if (!user) {
    return (
      <div className="page page-sm" style={{ paddingTop: "2rem" }}>
        <div className="alert alert-warning">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <span>Please <a onClick={() => navigate("login")}>sign in</a> to view your profile.</span>
        </div>
      </div>
    );
  }

  const initials = (user.first_name[0] + user.last_name[0]).toUpperCase();

  const handleSave = (e) => {
    e.preventDefault();
    setEditing(false);
    showToast("Profile updated successfully!", "success");
  };

  const workshops = [
    { workshop_type: "Python", date: "2025-03-15", instructor: "Dr. Prabhu Ramachandran" },
    { workshop_type: "Scilab", date: "2025-01-20", instructor: "Prof. Kannan Moudgalya" },
  ];

  if (editing) {
    return (
      <div className="page page-md">
        <button className="btn btn-ghost btn-sm" onClick={() => setEditing(false)} style={{ marginBottom: "1.25rem" }}>
          ← Cancel
        </button>
        <div className="card">
          <div className="card-header">Edit Profile</div>
          <div className="card-body">
            <form onSubmit={handleSave}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem" }}>
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input className="form-control" value={form.first_name} onChange={e => setForm(f => ({...f, first_name: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input className="form-control" value={form.last_name} onChange={e => setForm(f => ({...f, last_name: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-control" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input className="form-control" value={form.phone_number} onChange={e => setForm(f => ({...f, phone_number: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Institute</label>
                  <input className="form-control" value={form.institute} onChange={e => setForm(f => ({...f, institute: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <input className="form-control" value={form.department} onChange={e => setForm(f => ({...f, department: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input className="form-control" value={form.location} onChange={e => setForm(f => ({...f, location: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">State</label>
                  <select className="form-control" value={form.state} onChange={e => setForm(f => ({...f, state: e.target.value}))}>
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: "flex", gap: ".75rem", marginTop: ".5rem" }}>
                <button type="submit" className="btn btn-success">Save Profile</button>
                <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-md">
      {/* Profile header - new gradient banner style */}
      <div className="profile-header">
        <div className="profile-avatar-lg">{initials}</div>
        <div>
          <div className="profile-name">{user.full_name}</div>
          <div className="profile-role" style={{ color: "rgba(255,255,255,.65)", marginTop: ".15rem" }}>
            {user.email}
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: ".6rem" }}>
          <span className="badge" style={{ background: "rgba(255,255,255,.15)", color: "#fff", fontSize: ".76rem" }}>
            {user.group}
          </span>
          <button
            className="btn btn-sm"
            style={{ background: "rgba(255,255,255,.12)", color: "#fff", border: "1.5px solid rgba(255,255,255,.25)", display: "flex", alignItems: "center", gap: ".35rem" }}
            onClick={() => setEditing(true)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
            Edit Profile
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <p className="section-heading">Profile Details</p>
          <div className="info-grid">
            {[
              { label: "Institute", val: user.profile.institute },
              { label: "Department", val: user.profile.department },
              { label: "Phone Number", val: user.profile.phone_number },
              { label: "Location", val: user.profile.location },
              { label: "State", val: user.profile.state },
              { label: "Position", val: user.profile.position },
            ].map(item => (
              <div className="info-item" key={item.label}>
                <div className="info-item-label">{item.label}</div>
                <div className="info-item-value">{item.val || "—"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Workshops table */}
      <div style={{ marginTop: "1.75rem" }}>
        <p className="section-heading">My Workshops</p>
        <div className="card" style={{ overflow: "hidden" }}>
          {workshops.length > 0 ? (
            <div className="tbl-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Workshop</th>
                    <th>Instructor</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {workshops.map((w, i) => (
                    <tr key={i}>
                      <td className="td-main">{w.workshop_type}</td>
                      <td>{w.instructor || <span className="badge badge-warning">Pending</span>}</td>
                      <td>{new Date(w.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                      <td><span className="badge badge-success">Accepted</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state" style={{ padding: "2rem" }}>
              <div className="empty-state-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <h3>No workshops yet</h3>
              <p>You haven't proposed any workshops. Get started below.</p>
              <button className="btn btn-primary" onClick={() => navigate("propose-workshop")}>
                Propose Workshop
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
