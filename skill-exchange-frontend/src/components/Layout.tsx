import { useEffect, useState } from "react";
// import { useState } from 'react';
import {
  NavLink,
  Outlet,
  useNavigate,
} from 'react-router-dom';

import {
  Sprout,
  LayoutDashboard,
  BookOpen,
  Search,
  Users,
  Handshake,
  UserRound,
  MessageCircle,
  Bell,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const links = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    to: '/my-skills',
    label: 'My Skills',
    icon: BookOpen,
  },
  {
    to: '/browse',
    label: 'Find Teachers',
    icon: Search,
  },
  {
    to: '/matches',
    label: 'Matches',
    icon: Users,
  },
  {
    to: '/exchanges',
    label: 'Exchanges',
    icon: Handshake,
  },
  {
    to: '/messages',
    label: 'Messages',
    icon: MessageCircle,
  },
  {
    to: '/notifications',
    label: 'Notifications',
    icon: Bell,
  },
  {
    to: '/profile',
    label: 'My Profile',
    icon: UserRound,
  },
];

export default function Layout() {
  const [theme, setTheme] = useState<"light" | "dark">(
  () => localStorage.getItem("skillora-theme") === "dark"
    ? "dark"
    : "light"
);

useEffect(() => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("skillora-theme", theme);
}, [theme]);

const toggleTheme = () => {
  setTheme((previousTheme) =>
    previousTheme === "light" ? "dark" : "light"
  );
};
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-layout">

      {/* NAVIGATION BAR */}

      <header className="app-navbar">
        <div className="navbar-inner">

          <NavLink to="/dashboard" className="brand">
            <span className="brand-icon">
              <Sprout size={25} />
            </span>
            <span>Skillora</span>
          </NavLink>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive ? 'nav-item active' : 'nav-item'
                }
              >
                <Icon size={17} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="nav-user">
            <div className="user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>

            <span className="user-name">
              {user?.name || 'Member'}
            </span>

            <button
              className="logout-button"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut size={17} />
              <span>Logout</span>
            </button>
            
          </div>

        </div>
      </header>

      {/* PAGE CONTENT */}

      <main className="app-main">
        <div className="page-container">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
