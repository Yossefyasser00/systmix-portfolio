import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MessageCircle,
  Music2,
  Send,
} from 'lucide-react';

const CHANNEL_ICONS = {
  whatsapp: MessageCircle,
  email: Mail,
  facebook: Facebook,
  instagram: Instagram,
  tiktok: Music2,
};

export function Contact({ t, demoProject }) {
  const [selectedScopeIdx, setSelectedScopeIdx] = useState(0);
  const [name, setName] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (demoProject) {
      setMessage(`Hello SYSTMIX, I would like to request a private demo / build something similar to: ${demoProject}`);
    }
  }, [demoProject]);

  const buildBriefText = () => {
    const scope = t.contact.form.scopes[selectedScopeIdx] || '';
    return `Name: ${name}\nContact: ${contactInput}\nType: ${scope}\nDetails: ${message}`;
  };

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    if (!name.trim() || !contactInput.trim() || !message.trim()) return;
    const text = encodeURIComponent(buildBriefText());
    window.open(`https://wa.me/201097321202?text=${text}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleSubmitEmail = () => {
    if (!name.trim() || !contactInput.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`SYSTMIX Inquiry — ${t.contact.form.scopes[selectedScopeIdx]}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:systmixxx@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setContactInput('');
    setMessage('');
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>{t.contact.kicker}</span>
          </div>
          <h2 className="section-title">
            {t.contact.titleStart}{' '}
            <span className="text-accent">{t.contact.titleAccent}</span>
          </h2>
          <p className="section-desc">{t.contact.description}</p>
        </div>

        <div className="contact-grid">
          {/* Direct & Social Channels Card */}
          <div className="glass-card contact-info-card">
            <div className="availability-badge">
              <span className="pulse-dot" />
              <span>{t.contact.available}</span>
            </div>

            <div className="contact-channel-list">
              {t.contact.channels.map((ch) => {
                const Icon = CHANNEL_ICONS[ch.id] || Mail;
                const isExternal = ch.href.startsWith('http');
                return (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="contact-channel"
                  >
                    <div className="contact-channel-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="contact-channel-label">{ch.label}</div>
                      <div className="contact-channel-value">{ch.value}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="glass-card contact-form-card">
            {submitted ? (
              <div className="form-success-box">
                <CheckCircle2
                  size={44}
                  color="#38a3ff"
                  style={{ marginBottom: 14, display: 'inline-block' }}
                />
                <h3 className="project-title" style={{ marginBottom: 10 }}>
                  {t.contact.form.successTitle}
                </h3>
                <p className="project-summary" style={{ marginBottom: 22 }}>
                  {t.contact.form.successDesc}
                </p>
                <button type="button" className="pill-cta" onClick={handleReset}>
                  {t.contact.form.reset}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitWhatsApp}>
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="form-input"
                      placeholder={t.contact.form.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">
                      {t.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="text"
                      required
                      className="form-input"
                      placeholder={t.contact.form.emailPlaceholder}
                      value={contactInput}
                      onChange={(e) => setContactInput(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <span className="form-label">{t.contact.form.scopeLabel}</span>
                  <div className="scope-chips">
                    {t.contact.form.scopes.map((scope, idx) => (
                      <button
                        key={scope}
                        type="button"
                        className={`scope-chip ${selectedScopeIdx === idx ? 'selected' : ''}`}
                        onClick={() => setSelectedScopeIdx(idx)}
                      >
                        {scope}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    className="form-textarea"
                    placeholder={t.contact.form.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div className="form-submit-row">
                  <button type="submit" className="submit-btn">
                    <MessageCircle size={16} />
                    <span>{t.contact.form.submit}</span>
                  </button>
                  <button type="button" className="pill-cta" onClick={handleSubmitEmail}>
                    <Send size={15} />
                    <span>{t.contact.form.submitEmail}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
