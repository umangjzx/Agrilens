import { useState } from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import Icon from '../ui/Icon';
import Chatbot from '../Chatbot';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/dashboard/farm', label: 'My Farm', icon: 'farm' },
  { to: '/dashboard/crops', label: 'Crop Recommendation', icon: 'crop' },
  { to: '/dashboard/disease-detection', label: 'Disease Detection', icon: 'disease' },
  { to: '/dashboard/soil-analysis', label: 'Soil Analysis', icon: 'soil' },
  { to: '/dashboard/weather', label: 'Weather', icon: 'weather' },
  { to: '/dashboard/irrigation', label: 'Irrigation', icon: 'irrigation' },
  { to: '/dashboard/yield-prediction', label: 'Yield Prediction', icon: 'yield' },
  { to: '/dashboard/market', label: 'Market Prices', icon: 'market' },
  { to: '/dashboard/schemes', label: 'Govt. Schemes', icon: 'scheme' },
  { to: '/dashboard/analytics', label: 'Analytics', icon: 'analytics' },
  { to: '/dashboard/settings', label: 'Settings', icon: 'settings' },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="dash-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <Link to="/" className="logo">
          <div className="logo-mark"><Icon name="crop" size={18} className="text-white" /></div>AgriLens
        </Link>
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <Icon name={item.icon} size={18} />{item.label}
          </NavLink>
        ))}
        <div style={{ marginTop: 'auto', paddingTop: 16 }}>
          <button className="side-link" style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }} onClick={handleLogout}>
            <Icon name="logout" size={18} />Log Out
          </button>
        </div>
      </aside>

      <div className="main-area">
        <div className="topbar">
          <div className="flex gap-12">
            <button className="icon-btn mobile-sidebar-toggle" onClick={() => setSidebarOpen((o) => !o)} aria-label="Toggle menu">
              <Icon name="menu" size={17} />
            </button>
            <div className="topbar-search">
              <Icon name="search" size={15} />
              <input placeholder="Search AgriLens…" />
            </div>
          </div>
          <div className="flex gap-12">
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme"><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} /></button>
            <button className="icon-btn" aria-label="Notifications" onClick={() => navigate('/dashboard/notifications')}><Icon name="bell" size={16} /></button>
            <div className="flex gap-8" style={{ alignItems: 'center' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,var(--emerald),var(--sky))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 12, fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                {user?.name?.slice(0, 2).toUpperCase() || 'AG'}
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, display: window.innerWidth < 700 ? 'none' : 'inline' }}>{user?.name}</span>
            </div>
          </div>
        </div>
        <div className="dash-content">
          <Outlet />
        </div>
      </div>
      <Chatbot />
    </div>
  );
}
