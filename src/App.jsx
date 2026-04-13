import { useState, useEffect, useRef } from "react";
import { workshopService } from "./service";
import Navbar from "./components/Navbar";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import WorkshopTypesPage from "./components/WorkshopTypesPage";
import WorkshopTypeDetailsPage from "./components/WorkshopTypeDetailsPage";
import ProposeWorkshopPage from "./components/ProposeWorkshopPage";
import WorkshopStatusPage from "./components/WorkshopStatusPage";
import ViewProfilePage from "./components/ViewProfilePage";
import StatisticsPage from "./components/StatisticsPage";
import WorkshopDetailsPage from "./components/WorkshopDetailsPage";
import HomePage from "./components/HomePage";
import Toast from "./components/Toast";
import "./styles.css";


export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [pageParams, setPageParams] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const savedUser = workshopService.getCurrentUser();
    if (savedUser) setUser(savedUser);
  }, []);

  const navigate = (p, params = {}) => {
    setPage(p);
    setPageParams(params);
    window.scrollTo(0, 0);
  };

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogin = (credentials) => {
    const authenticatedUser = workshopService.login(credentials.username, credentials.password);
    if (authenticatedUser) {
      setUser(authenticatedUser);
      showToast(`Welcome back, ${authenticatedUser.first_name}!`, "success");
      navigate("home");
    } else {
      showToast("Invalid username or password.", "error");
    }
  };

  const handleLogout = () => {
    workshopService.logout();
    setUser(null);
    navigate("home");
    showToast("You've been logged out.", "info");
  };

  const handleRegister = (data) => {
    workshopService.register(data);
    showToast("Registration successful! You can now log in.", "success");
    navigate("login");
  };

  const renderPage = () => {
    switch (page) {
      case "home":
        return <HomePage user={user} navigate={navigate} />;
      case "login":
        return <LoginPage onLogin={handleLogin} navigate={navigate} />;
      case "register":
        return <RegisterPage onRegister={handleRegister} navigate={navigate} />;
      case "workshop-types":
        return <WorkshopTypesPage user={user} navigate={navigate} showToast={showToast} />;
      case "workshop-type-details":
        return <WorkshopTypeDetailsPage params={pageParams} user={user} navigate={navigate} />;
      case "propose-workshop":
        return <ProposeWorkshopPage user={user} navigate={navigate} showToast={showToast} />;
      case "workshop-status":
        return <WorkshopStatusPage user={user} navigate={navigate} showToast={showToast} />;
      case "view-profile":
        return <ViewProfilePage user={user} params={pageParams} navigate={navigate} showToast={showToast} />;
      case "statistics":
        return <StatisticsPage user={user} navigate={navigate} />;
      case "workshop-details":
        return <WorkshopDetailsPage user={user} params={pageParams} navigate={navigate} showToast={showToast} />;
      default:
        return <HomePage user={user} navigate={navigate} />;
    }
  };

  return (
    <div className="app">
      <Navbar user={user} navigate={navigate} onLogout={handleLogout} currentPage={page} />
      <main className="main-content">
        {renderPage()}
      </main>
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand" style={{ display: "flex", alignItems: "center", gap: ".5rem", marginBottom: ".6rem" }}>
              <img src="/fossee-logo.png" alt="FOSSEE" style={{ height: "40px" }} />
              <span>Workshops</span>
            </div>
            <p className="footer-tagline">
              Free &amp; Open Source Software for Education — empowering Indian institutions since 2009.
            </p>
          </div>
          <div>
            <div className="footer-col-title">Platform</div>
            <div className="footer-col-links">
              <a onClick={() => navigate("home")}>Home</a>
              <a onClick={() => navigate("workshop-types")}>Workshop Types</a>
              <a onClick={() => navigate("statistics")}>Statistics</a>
              <a onClick={() => navigate("propose-workshop")}>Propose Workshop</a>
            </div>
          </div>
          <div>
            <div className="footer-col-title">About</div>
            <div className="footer-col-links">
              <a href="https://fossee.in" target="_blank" rel="noreferrer">FOSSEE.in</a>
              <a href="https://python.fossee.in" target="_blank" rel="noreferrer">Python FOSSEE</a>
              <a href="https://scilab.in" target="_blank" rel="noreferrer">Scilab India</a>
              <a href="https://dwsim.fossee.in" target="_blank" rel="noreferrer">DWSIM FOSSEE</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-legal">
            © {new Date().getFullYear()} FOSSEE, IIT Bombay · Ministry of Education, Govt. of India
          </span>
          <div className="footer-badges">
            <span className="footer-badge">Open Source</span>
            <span className="footer-badge">Free Forever</span>
          </div>
        </div>
      </footer>
      {toast && <Toast message={toast.msg} type={toast.type} />}
    </div>
  );
}
