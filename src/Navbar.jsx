import { useState, useEffect, useRef } from 'react';
import './Navbar.css';
import { BookmarkIcon, MenuIcon, CloseIcon, PlusIcon, UserIcon } from './components/Icons';

const NAV_ITEMS = [
  { id: 'home', label: 'Explore' },
  { id: 'saved', label: 'Saved' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({
  activePage,
  onNavigate,
  savedCount,
  totalCount,
  customCount,
  onOpenWrite,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleNavClick = (pageId) => {
    onNavigate(pageId);
    setMenuOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Primary Navigation">
        <div className="navbar-left">
          <a
            href="#/"
            className="logo"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            <span className="logo-mark" aria-hidden="true">M</span>
            <span>Mama&apos;s Point</span>
          </a>
        </div>

        <ul className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#/${item.id === 'home' ? '' : item.id}`}
                className={`nav-link ${activePage === item.id ? 'nav-link--active' : ''}`}
                aria-current={activePage === item.id ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
                {item.id === 'saved' && savedCount > 0 && (
                  <span className="nav-pill-count">{savedCount}</span>
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-right">
          <button
            type="button"
            className="write-btn"
            onClick={() => {
              setMenuOpen(false);
              onOpenWrite();
            }}
          >
            <PlusIcon size={16} />
            <span>Write Post</span>
          </button>

          <button
            type="button"
            className={`icon-btn ${activePage === 'saved' ? 'icon-btn--active' : ''}`}
            aria-label={`Saved blogs (${savedCount})`}
            title="Saved blogs"
            onClick={() => handleNavClick('saved')}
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
                    <span>Published</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="popover-action"
                  onClick={() => handleNavClick('saved')}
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
