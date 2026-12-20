import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Images,
  Lock,
  X,
} from 'lucide-react';

export function Projects({ t, onRequestDemo }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const visibleProjects =
    activeFilter === 'all'
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === activeFilter);

  const openModal = (project) => {
    setSelectedProject(project);
    setActiveImageIdx(0);
  };

  const handleRequestDemo = (projectTitle) => {
    setSelectedProject(null);
    if (onRequestDemo) {
      onRequestDemo(projectTitle);
    }
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-topbar">
          <div className="section-header">
            <div className="section-kicker">
              <span className="section-kicker-dot" />
              <span>{t.projects.kicker}</span>
            </div>
            <h2 className="section-title">
              {t.projects.titleStart}{' '}
              <span className="text-accent">{t.projects.titleAccent}</span>
            </h2>
            <p className="section-desc">{t.projects.description}</p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Project categories">
            {t.projects.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`filter-pill ${activeFilter === f.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => {
            const isPrivate = project.accessType === 'private';
            const coverImg = project.images && project.images.length > 0 ? project.images[0] : null;

            return (
              <article
                key={project.id}
                className="glass-card project-card"
                onClick={() => openModal(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(project);
                  }
                }}
                tabIndex={0}
              >
                <div className="project-preview project-preview-media">
                  <div className="project-preview-top">
                    <span className="project-category-badge">{project.categoryLabel}</span>
                    <span className={`access-badge ${isPrivate ? 'private' : 'public'}`}>
                      {isPrivate ? <Lock size={12} /> : <Globe size={12} />}
                      <span>{isPrivate ? t.projects.privateBadge : t.projects.liveBadge}</span>
                    </span>
                  </div>

                  {coverImg ? (
                    <div className="project-shot-frame">
                      <img
                        src={coverImg.src}
                        alt={project.title}
                        className="project-shot-img"
                        loading="lazy"
                      />
                      {project.images.length > 1 && (
                        <span className="shot-count-pill">
                          <Images size={13} />
                          <span>{project.images.length}</span>
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="project-mockup-ui">
                      <div className="mockup-bars">
                        <div className="mockup-dots">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span className="mockup-domain">{project.domain}</span>
                        <span className="mockup-status">● {project.status}</span>
                      </div>
                      <div className="mockup-lines">
                        {project.stats.map((st) => (
                          <div key={st.lbl} className="mockup-stat">
                            <div className="mockup-stat-num">{st.num}</div>
                            <div className="mockup-stat-lbl">{st.lbl}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <div className="tag-row">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tag-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <button
                      type="button"
                      className="project-details-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(project);
                      }}
                    >
                      <span>{t.projects.viewDetails}</span>
                      <ArrowUpRight size={16} />
                    </button>

                    {!isPrivate && project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-live-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{t.projects.visitSite}</span>
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="project-demo-link"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRequestDemo(project.title);
                        }}
                      >
                        <Lock size={13} />
                        <span>{t.projects.requestDemo}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Single-page Architecture & Real Screenshot Gallery Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <span className="project-category-badge">{selectedProject.categoryLabel}</span>
                  <span
                    className={`access-badge ${
                      selectedProject.accessType === 'private' ? 'private' : 'public'
                    }`}
                  >
                    {selectedProject.accessType === 'private' ? (
                      <Lock size={12} />
                    ) : (
                      <Globe size={12} />
                    )}
                    <span>
                      {selectedProject.accessType === 'private'
                        ? t.projects.privateBadge
                        : t.projects.liveBadge}
                    </span>
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="project-title"
                  style={{ marginTop: 12, fontSize: '1.5rem' }}
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label={t.projects.closeModal}
              >
                <X size={18} />
              </button>
            </div>

            {selectedProject.accessType === 'private' && (
              <div className="private-notice-banner">
                <Lock size={15} style={{ flexShrink: 0 }} />
                <span>{t.projects.privateNote}</span>
              </div>
            )}

            {selectedProject.images && selectedProject.images.length > 0 && (
              <div className="modal-gallery">
                <div className="form-label">{t.projects.galleryLabel}</div>
                <div className="modal-shot-stage">
                  <img
                    src={selectedProject.images[activeImageIdx]?.src}
                    alt={selectedProject.images[activeImageIdx]?.caption || selectedProject.title}
                    className="modal-shot-img"
                  />
                </div>
                <p className="modal-shot-caption">
                  {selectedProject.images[activeImageIdx]?.caption}
                </p>

                {selectedProject.images.length > 1 && (
                  <div className="modal-thumb-row">
                    {selectedProject.images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        className={`modal-thumb-btn ${idx === activeImageIdx ? 'active' : ''}`}
                        onClick={() => setActiveImageIdx(idx)}
                      >
                        <img src={img.src} alt={img.caption} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <p className="project-summary" style={{ marginBottom: 18 }}>
              {selectedProject.summary}
            </p>

            <div className="mockup-lines" style={{ marginBottom: 22 }}>
              {selectedProject.stats.map((st) => (
                <div key={st.lbl} className="mockup-stat">
                  <div className="mockup-stat-num">{st.num}</div>
                  <div className="mockup-stat-lbl">{st.lbl}</div>
                </div>
              ))}
            </div>

            <div className="form-label">{t.projects.highlightsLabel}</div>
            <ul className="modal-features">
              {selectedProject.highlights.map((hl) => (
                <li key={hl}>
                  <CheckCircle2 size={18} color="#38a3ff" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <div className="modal-footer-bar">
              <div className="tag-row">
                {selectedProject.tech.map((tech) => (
                  <span key={tech} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-cta"
                >
                  <span>{t.projects.visitSite}</span>
                  <ExternalLink size={15} />
                </a>
              ) : (
                <button
                  type="button"
                  className="pill-cta"
                  onClick={() => handleRequestDemo(selectedProject.title)}
                >
                  <Lock size={14} />
                  <span>{t.projects.requestDemo}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
