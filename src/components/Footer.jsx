import React from 'react';
import { ArrowUp } from 'lucide-react';
import { SystmixLogo } from './SystmixLogo';

export function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="brand-link" aria-label="SYSTMIX">
          <SystmixLogo size={30} />
          <span className="brand-wordmark" style={{ fontSize: '1.2rem' }}>
            syst<span className="accent">mix</span>
          </span>
        </a>

        <p className="footer-copy" style={{ margin: 0 }}>
          © {new Date().getFullYear()} {t.footer.rights}
        </p>

        <a
          href="#home"
          className="lang-btn"
          style={{ textDecoration: 'none' }}
        >
          <ArrowUp size={14} />
          <span>{t.footer.backToTop}</span>
        </a>
      </div>
    </footer>
  );
}
