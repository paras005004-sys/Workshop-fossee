import { useState, useEffect } from "react";
import { workshopService } from "../service";


function WorkshopTable({ workshops, isInstructor, onAccept, navigate, type }) {
  if (workshops.length === 0) {
    return (
      <div style={{ padding: "1.5rem", color: "var(--text-muted)", textAlign: "center", fontSize: ".9rem" }}>
        No workshops in this category yet.
      </div>
    );
  }

  return (
    <div className="tbl-wrap">
      <table>
        <thead>
          <tr>
            {isInstructor && type === "accepted" && <th>Coordinator</th>}
            {isInstructor && type === "accepted" && <th>Institute</th>}
            {!isInstructor && type === "accepted" && <th>Workshop</th>}
            {!isInstructor && type === "accepted" && <th>Instructor</th>}
            {isInstructor && type === "proposed" && <th>Coordinator</th>}
            {isInstructor && type === "proposed" && <th>Institute</th>}
            {type === "proposed" && !isInstructor && <th>Workshop</th>}
            {isInstructor && type === "accepted" && <th>Workshop</th>}
            {isInstructor && type === "proposed" && <th>Workshop</th>}
            <th>Date</th>
            <th>Status</th>
            {isInstructor && type === "proposed" && <th>Action</th>}
            {!isInstructor && type === "accepted" && <th>Details</th>}
          </tr>
        </thead>
        <tbody>
          {workshops.map(w => (
            <tr key={w.id}>
              {isInstructor && <td className="td-main">{w.coordinator}</td>}
              {isInstructor && <td>{w.institute}</td>}
              {!isInstructor && type === "accepted" && <td className="td-main">{w.workshop_type}</td>}
              {!isInstructor && type === "accepted" && <td>{w.instructor}</td>}
              {!isInstructor && type === "proposed" && <td className="td-main">{w.workshop_type}</td>}
              <td className="td-main">{w.workshop_type}</td>
              <td>{new Date(w.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
              <td>
                <span className={`badge ${w.status === "Accepted" ? "badge-success" : "badge-warning"}`}>
                  {w.status}
                </span>
              </td>
              {isInstructor && type === "proposed" && (
                <td>
                  <button className="btn btn-primary btn-sm" onClick={() => onAccept(w.id)}>
                    Accept
                  </button>
                </td>
              )}
              {!isInstructor && type === "accepted" && (
                <td>
                  <button className="btn btn-ghost btn-sm" onClick={() => navigate("workshop-details", { workshop: w })}>
                    View
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function WorkshopStatusPage({ user, navigate, showToast }) {
  const [workshops, setWorkshops] = useState([]);

  useEffect(() => {
    if (user) {
      const allWorkshops = workshopService.getWorkshops();
      setWorkshops(allWorkshops);
    }
  }, [user]);

  const refresh = () => setWorkshops(workshopService.getWorkshops());

  if (!user) {
    return (
      <div className="page page-md">
        <div className="alert alert-warning">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <span>Please <a onClick={() => navigate("login")}>sign in</a> to view workshop status.</span>
        </div>
      </div>
    );
  }

  const isInstructor = user.group === "instructor";
  
  const myWorkshops = isInstructor 
    ? workshops 
    : workshops.filter(w => w.coordinator_id === user.id);

  const accepted = myWorkshops.filter(w => w.status === "Accepted");
  const proposed = myWorkshops.filter(w => w.status === "Pending");

  const handleAccept = (id) => {
    if (!window.confirm("Once accepted, you cannot reject. The coordinator will be notified. Continue?")) return;
    const updated = workshopService.acceptWorkshop(id, user.full_name);
    if (updated) {
      refresh();
      showToast("Workshop accepted successfully!", "success");
    }
  };

  const hasWorkshops = proposed.length > 0 || accepted.length > 0;

  if (!hasWorkshops) {
    return (
      <div className="page page-md">
        <div className="jumbotron">
          <h1>Welcome, {user.first_name}!</h1>
          <p>
            {isInstructor
              ? "Your workshop activity will appear here. Coordinators' proposals will show up once submitted."
              : "Your workshop activity will appear here. Go to Propose Workshop to request one at your institution."}
          </p>
        </div>
        {!isInstructor && (
          <button className="btn btn-primary btn-lg" onClick={() => navigate("propose-workshop")}>
            Propose Your First Workshop
          </button>
        )}
      </div>
    );
  }

  const myProposed = proposed;
  const myAccepted = accepted;

  return (
    <div className="page">
      <h1 className="page-title">Workshop Status</h1>
      <p className="page-subtitle">
        {isInstructor ? "Manage proposed and accepted workshops" : "Track your proposed and accepted workshops"}
      </p>

      <div className="status-section">
        <p className="section-heading" style={{ color: "var(--green)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: ".4rem" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--green)", display: "inline-block" }} />
            Accepted Workshops
          </span>
        </p>
        <div className="card" style={{ overflow: "hidden" }}>
          <WorkshopTable
            workshops={myAccepted}
            isInstructor={isInstructor}
            navigate={navigate}
            type="accepted"
          />
        </div>
      </div>

      <div className="status-section">
        <p className="section-heading" style={{ color: "var(--yellow)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: ".4rem" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--yellow)", display: "inline-block" }} />
            {isInstructor ? "Proposals Awaiting Review" : "My Pending Proposals"}
          </span>
        </p>
        <div className="card" style={{ overflow: "hidden" }}>
          <WorkshopTable
            workshops={myProposed}
            isInstructor={isInstructor}
            onAccept={handleAccept}
            navigate={navigate}
            type="proposed"
          />
        </div>
      </div>

      {!isInstructor && (
        <button className="btn btn-primary" onClick={() => navigate("propose-workshop")}>
          Propose Another Workshop
        </button>
      )}
    </div>
  );
}
