import React, { useEffect, useState } from 'react';
import { Globe, Menu, Send, X } from 'lucide-react';
import { SystmixLogo } from './SystmixLogo';

export function Navbar({ t, lang, onToggleLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollMid >= top && scrollMid < bottom) {
          setActiveSection(id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="brand-link" aria-label="SYSTMIX Home">
          <SystmixLogo size={38} />
          <span className="brand-wordmark">
            syst<span className="accent">mix</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="lang-btn"
            onClick={onToggleLang}
            aria-label="Toggle Language"
          >
            <Globe size={14} />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <a href="#contact" className="pill-cta">
            <Send size={14} />
            <span>{t.nav.cta}</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" className="pill-cta" onClick={handleLinkClick}>
            <Send size={14} />
            <span>{t.nav.cta}</span>
          </a>
        </div>
      )}
    </header>
  );
}
