export default function WorkshopTypeDetailsPage({ params, user, navigate }) {
  const w = params?.workshopType;

  if (!w) {
    return (
      <div className="page page-md">
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <h3>Workshop type not found</h3>
          <button className="btn btn-primary" onClick={() => navigate("workshop-types")}>
            Back to Workshop Types
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-md">
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: "1.25rem" }} onClick={() => navigate("workshop-types")}>
        ← Back to Workshop Types
      </button>

      <div className="card">
        <div className="card-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span>Workshop Details</span>
          <span className="badge badge-info">
            {w.duration} day{w.duration > 1 ? "s" : ""}
          </span>
        </div>
        <div className="card-body">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", color: "var(--navy)", marginBottom: "1.25rem" }}>
            {w.name}
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            <div>
              <div className="info-item-label">Duration</div>
              <div className="info-item-value">
                {w.duration} day{w.duration > 1 ? "s" : ""}
              </div>
            </div>

            <div>
              <div className="info-item-label">Description</div>
              <div className="info-item-value" style={{ lineHeight: 1.65 }}>
                {w.description}
              </div>
            </div>

            <div>
              <div className="info-item-label">Terms &amp; Conditions</div>
              <div
                className="alert alert-warning"
                style={{ marginBottom: 0, marginTop: ".4rem" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
                <span>{w.terms}</span>
              </div>
            </div>
          </div>

          {user && user.group !== "instructor" && (
            <div style={{ marginTop: "1.75rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border)" }}>
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate("propose-workshop", { preSelected: w.id })}
              >
                Propose this Workshop
              </button>
            </div>
          )}

          {!user && (
            <div className="alert alert-info" style={{ marginTop: "1.5rem" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16.5" r=".5" fill="currentColor"/>
              </svg>
              <span>
                <a onClick={() => navigate("login")} style={{ fontWeight: 600 }}>Sign in</a> to propose this workshop for your institution.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
