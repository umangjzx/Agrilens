import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../ui/Icon';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="nav">
        <Link to="/" className="logo">
          <div className="logo-mark"><Icon name="crop" size={18} className="text-white" strokeWidth={2} /></div>
          AgriLens
        </Link>
        <div className="nav-links">
          <a href="/#features">Features</a>
          <a href="/#how">How It Works</a>
          <a href="/#pricing">Pricing</a>
          <a href="/#faq">FAQ</a>
        </div>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>
          {isAuthenticated ? (
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Dashboard</button>
          ) : (
            <button className="btn btn-primary" onClick={() => navigate('/register')}>Start Farming Smarter</button>
          )}
          <button className="icon-btn" style={{ display: 'none' }} onClick={() => setOpen(!open)} aria-label="Menu">
            <Icon name="menu" size={17} />
          </button>
        </div>
      </nav>
    </>
  );
}
