import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { BookmarkIcon, MenuIcon, CloseIcon, PlusIcon, UserIcon } from './components/Icons';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/upload', label: 'Upload Blog' },
  { path: '/saved', label: 'Saved' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact' },
];

const Navbar = ({ savedCount, totalCount, customCount }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Primary Navigation">
        <div className="navbar-left">
          <Link to="/" className="logo" onClick={closeMenus}>
            <span className="logo-mark" aria-hidden="true">M</span>
            <span>Mama&apos;s Point</span>
          </Link>
        </div>

        <ul className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenus}
                >
                  {item.label}
                  {item.path === '/saved' && savedCount > 0 && (
                    <span className="nav-pill-count">{savedCount}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="navbar-right">
          <Link to="/upload" className="write-btn" onClick={closeMenus}>
            <PlusIcon size={16} />
            <span>Write Post</span>
          </Link>

          <button
            type="button"
            className={`icon-btn ${location.pathname === '/saved' ? 'icon-btn--active' : ''}`}
            aria-label={`Saved blogs (${savedCount})`}
            title="Saved blogs"
            onClick={() => {
              closeMenus();
              navigate('/saved');
            }}
          >
            <BookmarkIcon filled={savedCount > 0} size={19} />
            {savedCount > 0 && <span className="badge-count">{savedCount}</span>}
          </button>

          <div className="profile-menu" ref={profileRef}>
            <button
              type="button"
              className={`icon-btn ${profileOpen ? 'icon-btn--active' : ''}`}
              aria-label="Reader summary"
              aria-expanded={profileOpen}
              title="Reader stats"
              onClick={() => setProfileOpen((prev) => !prev)}
            >
              <UserIcon size={19} />
            </button>

            {profileOpen && (
              <div className="profile-popover" role="region" aria-label="Reading stats">
                <p className="popover-title">Reader Workspace</p>
                <div className="popover-stats">
                  <div>
                    <strong>{totalCount}</strong>
                    <span>Articles</span>
                  </div>
                  <div>
                    <strong>{savedCount}</strong>
                    <span>Saved</span>
                  </div>
                  <div>
                    <strong>{customCount}</strong>
                    <span>Uploaded</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="popover-action"
                  onClick={() => {
                    closeMenus();
                    navigate('/saved');
                  }}
                >
                  Open Reading List
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
