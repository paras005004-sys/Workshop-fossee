import { useState } from "react";

const ALL_WORKSHOPS = [
  { id: 1, coordinator: "Ananya Singh", institute: "DTU Delhi", instructor: "Dr. Prabhu Ramachandran", type: "Python", date: "2025-03-15", state: "Delhi" },
  { id: 2, coordinator: "Ravi Kumar", institute: "NIT Trichy", instructor: "Prof. Kannan Moudgalya", type: "Scilab", date: "2025-02-18", state: "Tamil Nadu" },
  { id: 3, coordinator: "Meera Iyer", institute: "BITS Pilani", instructor: "Dr. Prabhu Ramachandran", type: "Python", date: "2025-01-22", state: "Rajasthan" },
  { id: 4, coordinator: "Vivek Nair", institute: "VJTI Mumbai", instructor: "Dr. Anil Kumar", type: "eSim", date: "2025-03-08", state: "Maharashtra" },
  { id: 5, coordinator: "Priya Das", institute: "Jadavpur University", instructor: "Prof. Kannan Moudgalya", type: "Scilab", date: "2025-02-05", state: "West Bengal" },
  { id: 6, coordinator: "Suresh Babu", institute: "Osmania University", instructor: "Dr. Anil Kumar", type: "DWSIM", date: "2025-01-30", state: "Telangana" },
  { id: 7, coordinator: "Kavita Sharma", institute: "IIT Gandhinagar", instructor: "Dr. Prabhu Ramachandran", type: "Python", date: "2025-03-25", state: "Gujarat" },
  { id: 8, coordinator: "Arjun Reddy", institute: "REC Warangal", instructor: "Prof. Kannan Moudgalya", type: "OpenFOAM", date: "2025-02-14", state: "Telangana" },
  { id: 9, coordinator: "Nisha Patel", institute: "SVNIT Surat", instructor: "Dr. Anil Kumar", type: "Advanced Python", date: "2025-01-10", state: "Gujarat" },
  { id: 10, coordinator: "Deepak Mishra", institute: "MNNIT Allahabad", instructor: "Dr. Prabhu Ramachandran", type: "Python", date: "2025-03-01", state: "Uttar Pradesh" },
  { id: 11, coordinator: "Swati Joshi", institute: "Pune University", instructor: "Prof. Kannan Moudgalya", type: "Scilab", date: "2024-12-20", state: "Maharashtra" },
  { id: 12, coordinator: "Harish Rao", institute: "PESIT Bangalore", instructor: "Dr. Anil Kumar", type: "eSim", date: "2025-01-18", state: "Karnataka" },
];

const WORKSHOP_TYPES = ["Python", "Scilab", "DWSIM", "eSim", "OpenFOAM", "OSDAG", "Advanced Python"];
const STATES = ["All States", "Delhi", "Maharashtra", "Tamil Nadu", "Gujarat", "Telangana", "West Bengal", "Karnataka", "Rajasthan", "Uttar Pradesh"];

function BarChart({ data, title }) {
  const max = Math.max(...data.map(d => d.count), 1);
  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: ".8rem", color: "var(--text-muted)", marginBottom: ".85rem", textTransform: "uppercase", letterSpacing: ".06em" }}>
        {title}
      </div>
      {data.map(d => (
        <div className="chart-row" key={d.label}>
          <div className="chart-row-label" title={d.label}>{d.label}</div>
          <div className="chart-row-bar">
            <div className="chart-bar-wrap">
              <div className="chart-bar" style={{ width: `${(d.count / max) * 100}%` }} />
            </div>
          </div>
          <div className="chart-row-val">{d.count}</div>
        </div>
      ))}
    </div>
  );
}

export default function StatisticsPage({ user }) {
  const [filters, setFilters] = useState({ from: "", to: "", type: "", state: "All States", sort: "date_desc" });
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  const handle = (e) => { setFilters(f => ({...f, [e.target.name]: e.target.value})); setPage(1); };
  const clear = () => { setFilters({ from: "", to: "", type: "", state: "All States", sort: "date_desc" }); setPage(1); };

  let data = [...ALL_WORKSHOPS];
  if (filters.from) data = data.filter(w => w.date >= filters.from);
  if (filters.to) data = data.filter(w => w.date <= filters.to);
  if (filters.type) data = data.filter(w => w.type === filters.type);
  if (filters.state && filters.state !== "All States") data = data.filter(w => w.state === filters.state);
  if (filters.sort === "date_asc") data.sort((a, b) => a.date.localeCompare(b.date));
  else data.sort((a, b) => b.date.localeCompare(a.date));

  const totalPages = Math.ceil(data.length / PER_PAGE);
  const visible = data.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // chart data
  const byType = WORKSHOP_TYPES.map(t => ({ label: t, count: ALL_WORKSHOPS.filter(w => w.type === t).length })).filter(d => d.count > 0);
  const stateMap = {};
  ALL_WORKSHOPS.forEach(w => { stateMap[w.state] = (stateMap[w.state] || 0) + 1; });
  const byState = Object.entries(stateMap).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([label, count]) => ({ label, count }));

  return (
    <div className="page">
      <h1 className="page-title">Workshop Statistics</h1>
      <p className="page-subtitle">Explore FOSSEE workshop activity across India</p>

      <div className="stats-layout">
        {/* Filters sidebar */}
        <div>
          <div className="card">
            <div className="card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>Filters</span>
              <button className="btn btn-ghost btn-sm" onClick={clear}>✕ Clear</button>
            </div>
            <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: ".85rem" }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">From Date</label>
                <input className="form-control" type="date" name="from" value={filters.from} onChange={handle} />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">To Date</label>
                <input className="form-control" type="date" name="to" value={filters.to} onChange={handle} />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Workshop Type</label>
                <select className="form-control" name="type" value={filters.type} onChange={handle}>
                  <option value="">All Types</option>
                  {WORKSHOP_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">State</label>
                <select className="form-control" name="state" value={filters.state} onChange={handle}>
                  {STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Sort By</label>
                <select className="form-control" name="sort" value={filters.sort} onChange={handle}>
                  <option value="date_desc">Newest First</option>
                  <option value="date_asc">Oldest First</option>
                </select>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-body">
              <BarChart data={byType} title="By Workshop Type" />
              <div style={{ height: "1.25rem" }} />
              <BarChart data={byState} title="By State" />
            </div>
          </div>
        </div>

        {/* Table */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".85rem", flexWrap: "wrap", gap: ".5rem" }}>
            <div style={{ fontSize: ".88rem", color: "var(--text-muted)" }}>
              Showing <strong>{visible.length}</strong> of <strong>{data.length}</strong> workshops
            </div>
            <div className="pagination">
              <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => (
                <button key={i+1} className={`page-btn ${page === i+1 ? "active" : ""}`} onClick={() => setPage(i+1)}>{i+1}</button>
              ))}
              <button className="page-btn" disabled={page === totalPages || totalPages === 0} onClick={() => setPage(p => p + 1)}>›</button>
            </div>
          </div>

          <div className="card" style={{ overflow: "hidden" }}>
            <div className="tbl-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Coordinator</th>
                    <th>Institute</th>
                    <th>Instructor</th>
                    <th>Workshop</th>
                    <th>Date</th>
                    <th>State</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((w, i) => (
                    <tr key={w.id}>
                      <td style={{ color: "var(--text-muted)", fontSize: ".82rem" }}>{(page - 1) * PER_PAGE + i + 1}</td>
                      <td className="td-main">{w.coordinator}</td>
                      <td>{w.institute}</td>
                      <td>{w.instructor}</td>
                      <td><span className="badge badge-info">{w.type}</span></td>
                      <td>{new Date(w.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                      <td>{w.state}</td>
                    </tr>
                  ))}
                  {visible.length === 0 && (
                    <tr>
                      <td colSpan={7} style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)" }}>
                        No workshops match your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
