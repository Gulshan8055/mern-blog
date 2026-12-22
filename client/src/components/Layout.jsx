import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { BookOpen, PenLine, Menu, X, LogOut, UserCircle } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
export default function Layout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const nav = [
    ["Home", "/"],
    ["All posts", "/posts"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];
  return (
    <>
      <header className="topbar">
        <div className="nav-wrap">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <BookOpen size={19} />
            </span>{" "}
            ink<span>well.</span>
          </Link>
          <button
            className="mobile-menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? "nav-links open" : "nav-links"}>
            {nav.map(([label, path]) => (
              <NavLink key={path} to={path} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            {user ? (
              <>
                <Link className="nav-profile" to="/dashboard">
                  <UserCircle size={17} />
                  {user.name.split(" ")[0]}
                </Link>
                {user.role === "admin" && (
                  <Link to="/admin" className="admin-link">
                    Admin
                  </Link>
                )}
                <button
                  className="icon-button"
                  title="Log out"
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                >
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="login-link">
                  Log in
                </Link>
                <Link to="/signup" className="button button-dark button-small">
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <BookOpen size={18} />
            </span>{" "}
            ink<span>well.</span>
          </Link>
          <p>A little corner of the internet for ideas worth sharing.</p>
          <div>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/posts">Explore</Link>
          </div>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} InkWell. Made for curious minds.
        </div>
      </footer>
    </>
  );
}
