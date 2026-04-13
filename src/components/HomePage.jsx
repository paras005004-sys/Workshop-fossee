// Clean SVG icon components — no emojis, no AI filler
const IconBooks = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const IconPenEdit = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const IconBarChart = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
    <line x1="2" y1="20" x2="22" y2="20"/>
  </svg>
);

const IconCalendar = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const IconUnlock = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
  </svg>
);

const IconBuilding = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="18"/>
    <path d="M16 8h4l3 3v10h-7V8z"/>
    <line x1="5" y1="8" x2="5" y2="8.01"/>
    <line x1="9" y1="8" x2="9" y2="8.01"/>
    <line x1="5" y1="12" x2="5" y2="12.01"/>
    <line x1="9" y1="12" x2="9" y2="12.01"/>
    <line x1="5" y1="16" x2="5" y2="16.01"/>
    <line x1="9" y1="16" x2="9" y2="16.01"/>
  </svg>
);

export default function HomePage({ user, navigate }) {
  const cards = [
    {
      Icon: IconBooks,
      color: "#2563eb",
      bg: "#eff6ff",
      title: "Browse Workshop Types",
      desc: "Explore Python, Scilab, DWSIM and more FOSSEE workshops available for your institute.",
      action: () => navigate("workshop-types"),
    },
    {
      Icon: IconPenEdit,
      color: "#059669",
      bg: "#f0fdf4",
      title: "Propose a Workshop",
      desc: "Request a hands-on FOSSEE workshop at your institution on a date that suits you.",
      action: () => navigate(user ? "propose-workshop" : "login"),
    },
    {
      Icon: IconBarChart,
      color: "#d97706",
      bg: "#fffbeb",
      title: "View Statistics",
      desc: "See workshop activity across India — filter by state, type, or date range.",
      action: () => navigate("statistics"),
    },
    {
      Icon: IconCalendar,
      color: "#7c3aed",
      bg: "#f5f3ff",
      title: "Track Your Workshops",
      desc: "Check the status of workshops you've proposed or are conducting as an instructor.",
      action: () => navigate(user ? "workshop-status" : "login"),
    },
    {
      Icon: IconUnlock,
      color: "#0891b2",
      bg: "#ecfeff",
      title: "Free & Open Source",
      desc: "All FOSSEE workshops are completely free. No registration fees, no hidden costs.",
      action: null,
    },
    {
      Icon: IconBuilding,
      color: "#be185d",
      bg: "#fdf2f8",
      title: "IIT Bombay Initiative",
      desc: "Backed by Ministry of Education, Govt. of India under the National Mission on Education.",
      action: null,
    },
  ];

  const stats = [
    { num: "2,400+", label: "Workshops Conducted" },
    { num: "28", label: "States Covered" },
    { num: "1,800+", label: "Institutions" },
    { num: "70,000+", label: "Participants" },
  ];

  const workshopTypes = ["Python", "Scilab", "DWSIM", "eSim", "OpenFOAM", "Advanced Python", "OSDAG"];

  return (
    <>
      {/* ── Hero ── */}
      <div className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-glow-1" />
        <div className="hero-glow-2" />

        <div className="hero-inner">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            IIT Bombay · FOSSEE Initiative
          </div>

          <h1>
            Free &amp; Open Source<br />
            <em>Software for Education</em>
          </h1>

          <p>
            Enabling engineering colleges across India with hands-on workshops
            on Python, Scilab, DWSIM, OpenFOAM, and more — completely free of cost.
          </p>

          <div className="hero-cta">
            <button className="btn btn-accent btn-lg" onClick={() => navigate("workshop-types")}>
              Explore Workshops →
            </button>
            {!user && (
              <button
                className="btn btn-lg hero-btn-ghost"
                onClick={() => navigate("register")}
              >
                Register as Coordinator
              </button>
            )}
            {user && (
              <button
                className="btn btn-lg hero-btn-ghost"
                onClick={() => navigate("propose-workshop")}
              >
                Propose a Workshop
              </button>
            )}
          </div>
        </div>

        <div className="hero-scroll-hint">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
          Scroll to explore
        </div>
      </div>

      {/* ── Stats strip ── */}
      <div className="stats-strip">
        <div className="stats-strip-inner">
          {stats.map((s) => (
            <div className="stat-item" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main cards grid ── */}
      <div className="home-body">
        <p className="home-section-label">What you can do</p>
        <h2 className="home-section-title">Everything you need, in one place</h2>
        <p className="home-section-sub">
          From browsing available workshops to proposing one at your institution — manage it all here.
        </p>

        <div className="home-grid">
          {cards.map((c) => (
            <div
              className={`home-card${c.action ? " clickable" : ""}`}
              key={c.title}
              onClick={c.action || undefined}
            >
              <div
                className="home-card-icon"
                style={{ background: c.bg, color: c.color }}
              >
                <c.Icon />
              </div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              {c.action && (
                <div className="home-card-arrow" style={{ color: c.color }}>
                  Learn more <span>→</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Workshop types pills ── */}
        <div className="featured-workshops">
          <p className="home-section-label">Available programs</p>
          <h2 className="home-section-title">Workshop Types</h2>
          <p className="home-section-sub">
            Browse by software — each workshop is customised to your disciplinary needs.
          </p>
          <div className="wt-pills">
            {workshopTypes.map(t => (
              <button
                key={t}
                className="wt-pill"
                onClick={() => navigate("workshop-types")}
              >
                {t}
              </button>
            ))}
            <button className="wt-pill" onClick={() => navigate("workshop-types")}>
              View all →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
