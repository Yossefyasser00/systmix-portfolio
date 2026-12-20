import React from 'react';
import { Code2, Database, Layers } from 'lucide-react';

const PILLAR_ICONS = {
  web: Code2,
  systems: Layers,
  backend: Database,
};

export function About({ t }) {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>{t.about.kicker}</span>
          </div>
          <h2 className="section-title">
            {t.about.titleStart}{' '}
            <span className="text-accent">{t.about.titleAccent}</span>
          </h2>
          <p className="section-desc">{t.about.description}</p>
        </div>

        {/* Studio Story + Engineering Pillars */}
        <div className="about-top-grid">
          <div className="glass-card about-story-card">
            <p className="about-story-text">{t.about.story}</p>

            <div className="about-metrics">
              {t.about.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="metric-value">
                    {metric.value}
                    <span>{metric.suffix}</span>
                  </div>
                  <div className="metric-label">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pillars-list">
            {t.about.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Code2;
              return (
                <div key={pillar.id} className="glass-card pillar-card">
                  <div className="pillar-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-desc">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Co-Founders Duo */}
        <div className="founders-grid">
          {t.about.founders.map((founder) => (
            <article key={founder.initials} className="glass-card founder-card">
              <div className="founder-avatar">{founder.initials}</div>
              <div>
                <h3 className="founder-name">{founder.name}</h3>
                <p className="founder-role">{founder.role}</p>
                <p className="founder-bio">{founder.bio}</p>
                <div className="tag-row">
                  {founder.skills.map((skill) => (
                    <span key={skill} className="tag-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Integrated Compact Core Stack Strip */}
        <div className="glass-card stack-strip">
          <span className="stack-strip-label">{t.about.stackLabel}</span>
          <div className="stack-strip-items">
            {t.about.stackItems.map((item) => (
              <div key={item.name} className="stack-pill">
                <span
                  className="stack-pill-dot"
                  style={{
                    backgroundColor: item.color,
                    boxShadow: `0 0 10px ${item.color}`,
                  }}
                />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
