import { useState } from "react";

const WORKSHOP_TYPES = [
  { id: 1, name: "Python", duration: 2, description: "Introductory workshop on Python programming covering data types, control flow, functions, and basic file I/O using FOSSEE's spoken tutorial approach.", terms: "Minimum 30 participants required. Lab with internet access is mandatory." },
  { id: 2, name: "Scilab", duration: 2, description: "Hands-on Scilab workshop covering numerical computing, matrix operations, plotting, and solving engineering problems.", terms: "Participants must have basic knowledge of mathematics. Lab required." },
  { id: 3, name: "DWSIM", duration: 1, description: "Chemical process simulation workshop using DWSIM — an open-source simulation tool for thermodynamic and mass balance calculations.", terms: "For chemical engineering departments only. Minimum 20 participants." },
  { id: 4, name: "OpenFOAM", duration: 3, description: "Computational Fluid Dynamics workshop using OpenFOAM for mesh generation, solver setup, and post-processing.", terms: "Linux systems required. Minimum 15 participants with CFD background." },
  { id: 5, name: "eSim", duration: 2, description: "Electronic circuit simulation workshop using eSim — FOSSEE's EDA tool for analog and digital circuit design.", terms: "For electronics and electrical engineering departments. Minimum 25 participants." },
  { id: 6, name: "OSDAG", duration: 1, description: "Structural steel design workshop using OSDAG — an open-source software for IS 800:2007 based steel design.", terms: "For civil and structural engineering students. Minimum 20 participants." },
  { id: 7, name: "Oscad", duration: 2, description: "Open Source Computer Aided Design workshop combining PCB design and SPICE simulation.", terms: "Electronics background preferred. Minimum 20 participants." },
  { id: 8, name: "Advanced Python", duration: 3, description: "Advanced Python topics including NumPy, SciPy, Matplotlib, Pandas, and data analysis for science and engineering applications.", terms: "Basic Python knowledge required. Minimum 25 participants." },
];

export default function WorkshopTypesPage({ user, navigate, showToast }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  const filtered = WORKSHOP_TYPES.filter(w =>
    w.name.toLowerCase().includes(search.toLowerCase()) ||
    w.description.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="page">
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
        <div>
          <h1 className="page-title">Workshop Types</h1>
          <p className="page-subtitle" style={{ margin: 0 }}>Browse all available FOSSEE workshops for your institution</p>
        </div>
        {user?.group === "instructor" && (
          <button className="btn btn-primary" onClick={() => showToast("Add Workshop Type — connect to backend", "info")}>
            + Add Workshop Type
          </button>
        )}
      </div>

      {/* Search */}
      <div style={{ marginBottom: "1.5rem", maxWidth: 400, position: "relative" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: ".8rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }}>
          <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          className="form-control"
          placeholder="Search workshops..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          style={{ paddingLeft: "2.5rem" }}
        />
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <h3>No workshops found</h3>
          <p>Try a different search term.</p>
          <button className="btn btn-ghost" onClick={() => setSearch("")}>Clear search</button>
        </div>
      ) : (
        <>
          <div className="wt-grid">
            {visible.map(w => (
              <div className="wt-card" key={w.id}>
                <div className="wt-card-header">
                  <div>
                    <div className="wt-card-name">{w.name}</div>
                    <div className="wt-card-dur" style={{ display: "flex", alignItems: "center", gap: ".35rem" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      {w.duration} day{w.duration > 1 ? "s" : ""}
                    </div>
                  </div>
                  <span className="badge badge-info">{w.duration}d</span>
                </div>
                <p className="wt-card-desc">{w.description}</p>
                <div className="wt-card-footer">
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => navigate("workshop-type-details", { workshopType: w })}
                  >
                    View Details
                  </button>
                  {user && user.group !== "instructor" && (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => navigate("propose-workshop", { preSelected: w.id })}
                    >
                      Propose
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
              <div className="pagination">
                <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    className={`page-btn ${page === i + 1 ? "active" : ""}`}
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button className="page-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>›</button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
