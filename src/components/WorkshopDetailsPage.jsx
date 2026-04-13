import { useState } from "react";

const SAMPLE_COMMENTS = [
  { id: 1, author: "Dr. Prabhu Ramachandran", author_id: 10, date: "2025-03-02", comment: "Lab access timings confirmed with institute admin. Please ensure all PCs have Python 3.10+ installed.", public: false },
  { id: 2, author: "Arjun Sharma", author_id: 1, date: "2025-03-04", comment: "Lab is ready, 42 participants confirmed. Will send final list by tomorrow.", public: true },
];

export default function WorkshopDetailsPage({ user, params, navigate, showToast }) {
  const w = params?.workshop;
  const [comments, setComments] = useState(SAMPLE_COMMENTS);
  const [form, setForm] = useState({ comment: "", public: true });

  if (!w) {
    return (
      <div className="page page-md">
          <div className="empty-state">
          <div className="empty-state-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <h3>Workshop not found</h3>
          <button className="btn btn-primary" onClick={() => navigate("workshop-status")}>
            Back to Status
          </button>
        </div>
      </div>
    );
  }

  const postComment = (e) => {
    e.preventDefault();
    if (!form.comment.trim()) return;
    setComments(prev => [...prev, {
      id: Date.now(),
      author: user?.full_name || "You",
      author_id: user?.id || 0,
      date: new Date().toISOString().split("T")[0],
      comment: form.comment,
      public: form.public,
    }]);
    setForm({ comment: "", public: true });
    showToast("Comment posted!", "success");
  };

  const isInstructor = user?.group === "instructor";

  return (
    <div className="page page-md">
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: "1.25rem" }} onClick={() => navigate("workshop-status")}>
        ← Back to Status
      </button>

      {/* Workshop details card */}
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <div className="card-header">Workshop Details</div>
        <div className="card-body">
          <div className="info-grid">
            <div className="info-item">
              <div className="info-item-label">Workshop Type</div>
              <div className="info-item-value" style={{ fontWeight: 700, color: "var(--navy)" }}>
                {w.workshop_type}
              </div>
            </div>
            <div className="info-item">
              <div className="info-item-label">Date</div>
              <div className="info-item-value">
                {new Date(w.date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </div>
            </div>
            <div className="info-item">
              <div className="info-item-label">Coordinator</div>
              <div className="info-item-value">{w.coordinator || "—"}</div>
            </div>
            <div className="info-item">
              <div className="info-item-label">Institute</div>
              <div className="info-item-value">{w.institute || "—"}</div>
            </div>
            <div className="info-item">
              <div className="info-item-label">Instructor</div>
              <div className="info-item-value">
                {w.instructor || <span className="badge badge-warning">Pending assignment</span>}
              </div>
            </div>
            <div className="info-item">
              <div className="info-item-label">Status</div>
              <div className="info-item-value">
                <span className={`badge ${w.status === "Accepted" ? "badge-success" : "badge-warning"}`}>
                  {w.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Post comment */}
      {user && (
        <div className="card" style={{ marginBottom: "1.5rem" }}>
          <div className="card-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span>Post a Comment</span>
            {isInstructor && (
              <label className="checkbox-row" style={{ fontWeight: 400, fontSize: ".82rem" }}>
                <input
                  type="checkbox"
                  checked={form.public}
                  onChange={e => setForm(f => ({...f, public: e.target.checked}))}
                />
                Public
                <span style={{ color: "var(--text-muted)", marginLeft: ".25rem" }}>
                  (non-public = instructors only)
                </span>
              </label>
            )}
          </div>
          <div className="card-body">
            <form onSubmit={postComment}>
              <div className="form-group">
                <textarea
                  className="form-control"
                  placeholder="Write your comment here..."
                  value={form.comment}
                  onChange={e => setForm(f => ({...f, comment: e.target.value}))}
                  rows={3}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button type="submit" className="btn btn-primary btn-sm">Post Comment</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Comments list */}
      <p className="section-heading">
        Comments ({comments.filter(c => isInstructor || c.public).length})
      </p>
      {comments
        .filter(c => isInstructor || c.public)
        .map(c => (
          <div className="card comment-card" key={c.id}>
            <div className="card-body">
              <div style={{ display: "flex", alignItems: "center", gap: ".5rem", marginBottom: ".5rem" }}>
                <span className="comment-author">{c.author}</span>
                {!c.public && <span className="badge badge-dark">Instructors only</span>}
                <span className="comment-meta">
                  {new Date(c.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </span>
              </div>
              <p className="comment-body">{c.comment}</p>
            </div>
          </div>
        ))
      }
      {comments.filter(c => isInstructor || c.public).length === 0 && (
        <div style={{ color: "var(--text-muted)", fontSize: ".9rem", textAlign: "center", padding: "1.5rem" }}>
          No comments yet. Be the first to add one.
        </div>
      )}
    </div>
  );
}
