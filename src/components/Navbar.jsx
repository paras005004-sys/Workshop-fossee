import { useState, useRef, useEffect } from "react";

export default function Navbar({ user, navigate, onLogout, currentPage }) {
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 20);
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("scroll", onScroll);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const nav = (p) => { navigate(p); setMobileOpen(false); setDropOpen(false); };
  const isActive = (p) => currentPage === p ? "active" : "";

  const initials = user
    ? (user.first_name[0] + user.last_name[0]).toUpperCase()
    : "";

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <span className="navbar-brand" onClick={() => nav("home")}>
          <img src="/fossee-logo.png" alt="FOSSEE" style={{ height: "32px", display: "block", marginBottom: 2 }} />
          <span>Workshops</span>
        </span>

        {/* Desktop links */}
        <ul className="navbar-links">
          <li>
            <a className={isActive("home")} onClick={() => nav("home")}>Home</a>
          </li>
          <li>
            <a className={isActive("statistics")} onClick={() => nav("statistics")}>Statistics</a>
          </li>
          {user && (
            <>
              <li>
                <a className={isActive("workshop-status")} onClick={() => nav("workshop-status")}>
                  My Workshops
                </a>
              </li>
              <li>
                <a className={isActive("workshop-types")} onClick={() => nav("workshop-types")}>
                  Workshop Types
                </a>
              </li>
              {user.group !== "instructor" && (
                <li>
                  <a className={isActive("propose-workshop")} onClick={() => nav("propose-workshop")}>
                    Propose
                  </a>
                </li>
              )}
            </>
          )}
        </ul>

        <div className="navbar-spacer" />

        {/* Right side */}
        {user ? (
          <div className="navbar-user" ref={dropRef}>
            <div
              className="navbar-avatar"
              onClick={() => setDropOpen((o) => !o)}
              title={user.full_name}
            >
              {initials}
            </div>
            {dropOpen && (
              <div className="user-dropdown">
                <div className="user-dropdown-header">
                  <div className="user-dropdown-name">{user.full_name}</div>
                  <div className="user-dropdown-role">{user.group}</div>
                </div>
                <a onClick={() => nav("view-profile")}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                  My Profile
                </a>
                <a onClick={() => nav("view-profile")}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  Change Password
                </a>
                <button className="dropdown-danger" onClick={onLogout}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <ul className="navbar-links" style={{ marginLeft: 0 }}>
            <li>
              <a className={isActive("login")} onClick={() => nav("login")}>Sign In</a>
            </li>
            <li>
              <a
                onClick={() => nav("register")}
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  borderRadius: 8,
                  padding: ".38rem .9rem",
                }}
              >
                Register
              </a>
            </li>
          </ul>
        )}

        {/* Hamburger */}
        <button
          className={`hamburger${mobileOpen ? " open" : ""}`}
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="mobile-nav">
          <a onClick={() => nav("home")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12L12 3l9 9"/><path d="M9 21V12h6v9"/></svg>
            Home
          </a>
          <a onClick={() => nav("statistics")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="12" width="4" height="9"/><rect x="10" y="7" width="4" height="14"/><rect x="17" y="3" width="4" height="18"/></svg>
            Statistics
          </a>
          {user ? (
            <>
              <a onClick={() => nav("workshop-status")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                My Workshops
              </a>
              <a onClick={() => nav("workshop-types")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                Workshop Types
              </a>
              {user.group !== "instructor" && (
                <a onClick={() => nav("propose-workshop")}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
                  Propose Workshop
                </a>
              )}
              <div className="mobile-nav-divider" />
              <a onClick={() => nav("view-profile")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                My Profile
              </a>
              <button onClick={onLogout} style={{ color: "#fca5a5" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <div className="mobile-nav-divider" />
              <a onClick={() => nav("login")}>Sign In</a>
              <a onClick={() => nav("register")}>Register</a>
            </>
          )}
        </div>
      )}
    </>
  );
}
