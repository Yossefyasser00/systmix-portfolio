import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { SystmixLogo } from './SystmixLogo';
import { TechBadgeRow } from './TechIcons';
import { ParticleWaveCanvas } from './ParticleWaveCanvas';

export function Hero({ t, lang }) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        {/* Left Column: Brand & Value Proposition */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">{t.hero.eyebrow}</span>
          </div>

          <h1 className="hero-title">
            <span className="brand-syst">SYST</span>
            <span className="brand-mix">MIX</span>
          </h1>

          <p className="hero-subtitle">{t.hero.subtitle}</p>

          <p className="hero-description">{t.hero.description}</p>

          <div className="hero-actions">
            <a href="#projects" className="hero-cta-primary">
              <span>{t.hero.cta}</span>
              <ArrowIcon size={18} className="arrow-icon" />
            </a>
          </div>

          <TechBadgeRow tooltips={t.hero.techTooltips} />
        </div>

        {/* Right Column: Founders Portrait + Orbital Ring + Watermark */}
        <div className="hero-visual">
          <div className="hero-orbital-ring" aria-hidden="true">
            <span className="hero-orbital-dot" />
          </div>

          <div className="hero-watermark" aria-hidden="true">
            <SystmixLogo size={230} watermark />
          </div>

          <div className="hero-blue-aura" aria-hidden="true" />

          <div className="hero-founders-wrap">
            <img
              src="/images/founders-clean.png"
              alt="SYSTMIX co-founders collaborating on a laptop"
              className="hero-founders-img"
              decoding="sync"
            />
          </div>
        </div>
      </div>

      {/* Glowing 3D Particle Wave Canvas */}
      <ParticleWaveCanvas />

      {/* Bottom Scroll Indicator */}
      <div className="hero-scroll-bar">
        <span className="hero-scroll-line" />
        <a href="#about" className="scroll-mouse" aria-label="Scroll to Who We Are">
          <span className="scroll-mouse-dot" />
        </a>
        <span className="hero-scroll-line" />
      </div>
    </section>
  );
}
