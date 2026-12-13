import { useState, useEffect } from 'react';

export default function Header({ brandName = 'Czechy na luzie', links = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const mediaQuery = window.matchMedia('(min-width: 769px)');
    const handleResize = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleResize);
    };
  }, []);

  return (
    <header className="site-header">
      <a href="#hero" className="logo">
        {brandName}
      </a>
      <button
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
      <nav
        id="main-nav"
        className={`main-nav ${menuOpen ? 'open' : ''}`}
        aria-label="Menu główne"
      >
        <ul className="nav-list">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
