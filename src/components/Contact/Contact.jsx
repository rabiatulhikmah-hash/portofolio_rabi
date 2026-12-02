import { useState } from 'react';
import Icon from '../Icon/Icon';
import { contact } from '../../data/contact';
import styles from './Contact.module.css';

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(contact.email)}`;
const initialForm = { name: '', email: '', message: '' };

const CURRENT_YEAR = new Date().getFullYear();

export default function Contact({ mode = 'landing', onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');

  const handleCopyEmail = async (e) => {
    e?.preventDefault?.();
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (event.target._honey?.value) {
      setStatus('success');
      setForm(initialForm);
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `New message from ${form.name} via portfolio`,
          _captcha: false,
          _template: 'table',
        }),
      });

      if (!response.ok) throw new Error('Request failed');

      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
    }
  };

  const isLoading = status === 'loading';

  // =========================================================================
  // MODE 1: QUICK BUTTON CTA (Bottom of landing page)
  // =========================================================================
  if (mode === 'quick-cta') {
    return (
      <section className={styles.quickCtaSection} aria-label="Quick Contact Access">
        <div className={styles.quickCtaInner}>
          <div className={styles.quickCtaTextCol}>
            <span className={styles.quickCtaTag}>COLLABORATION</span>
            <h2 className={styles.quickCtaTitle}>
              Have a project in mind or an opportunity to explore?
            </h2>
          </div>

          <div className={styles.quickCtaActions}>
            <button
              type="button"
              className={styles.quickTalkBtn}
              onClick={() => onNavigate?.('home', 'contact')}
            >
              <span>LET&apos;S TALK</span>
              <Icon name="arrow-up-right" size={18} />
            </button>

            <button
              type="button"
              className={styles.quickCopyBtn}
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              <span>{copied ? 'EMAIL COPIED ✓' : contact.email}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // MODE 2: LANDING PAGE FULL SECTION ("landing") & DEDICATED CONTACT PAGE ("page")
  // =========================================================================
  const isLanding = mode === 'landing';
  const RootTag = isLanding ? 'section' : 'article';

  return (
    <RootTag
      id={isLanding ? 'contact' : 'contact-page'}
      className={isLanding ? styles.contactLandingSection : styles.contactPage}
    >
      <div className={styles.pageContainer}>
        {/* Main 2-Column Balanced Grid */}
        <div className={styles.editorialGrid}>
          {/* LEFT COLUMN: Direct Click-to-Copy Email, Collaboration & Connect */}
          <div className={styles.leftCol}>
            <div className={styles.emailWrapper}>
              <button
                type="button"
                className={styles.editorialEmailBtn}
                onClick={handleCopyEmail}
                title="Click to copy email address"
                aria-label="Copy email rabiatulhikmah41@gmail.com"
              >
                <span className={styles.editorialEmailText}>{contact.email}</span>
                <span className={`${styles.copyFeedback} ${copied ? styles.copyFeedbackActive : ''}`}>
                  {copied ? 'COPIED TO CLIPBOARD ✓' : 'CLICK TO COPY EMAIL ↗'}
                </span>
              </button>
            </div>

            {/* Tightened Collaboration Description in English */}
            <section className={styles.infoBlock}>
              <h2 className={styles.blockHeading}>Collaboration</h2>
              <p className={styles.blockParagraph}>
                Available for full-stack engineering, responsive UI architecture, and data-driven AI systems. Open to select client projects, contract collaborations, and full-time engineering roles.
              </p>
            </section>

            {/* Resume / CV Link */}
            <section className={styles.infoBlock}>
              <h3 className={styles.subHeading}>Credentials</h3>
              <a
                href={contact.cv.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.docLink}
              >
                <span>View CV</span>
                <Icon name="arrow-up-right" size={16} />
              </a>
            </section>

            {/* Social Links */}
            <section className={styles.infoBlock}>
              <h3 className={styles.subHeading}>Connect</h3>
              <div className={styles.socialRow}>
                <a
                  href={contact.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <span>LinkedIn</span>
                  <span className={styles.arrowIcon}>↗</span>
                </a>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Direct Message Form */}
          <div className={styles.rightCol}>
            <div className={styles.formCard}>
              <div className={styles.formHeader}>
                <span className={styles.sectionKicker}>DIRECT INQUIRY</span>
                <h2 className={styles.formTitle}>Start a Conversation</h2>
                <p className={styles.formSubtitle}>
                  Leave a message with your project details or collaboration opportunity, and I&apos;ll get back to you promptly.
                </p>
              </div>

              <form className={styles.cleanForm} onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  className={styles.honey}
                  aria-hidden="true"
                />

                <div className={styles.inputGroup}>
                  <label htmlFor="direct-name" className={styles.inputLabel}>
                    YOUR NAME
                  </label>
                  <input
                    id="direct-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jane Doe or Organization"
                    value={form.name}
                    onChange={handleChange}
                    disabled={isLoading}
                    className={styles.cleanInput}
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="direct-email" className={styles.inputLabel}>
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="direct-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck="false"
                    placeholder="jane@example.com"
                    value={form.email}
                    onChange={handleChange}
                    disabled={isLoading}
                    className={styles.cleanInput}
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="direct-message" className={styles.inputLabel}>
                    PROJECT DETAILS
                  </label>
                  <textarea
                    id="direct-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project, timeline, or idea..."
                    value={form.message}
                    onChange={handleChange}
                    disabled={isLoading}
                    className={styles.cleanTextarea}
                  />
                </div>

                <div className={styles.formActionRow}>
                  <button
                    type="submit"
                    className={styles.sendBtn}
                    disabled={isLoading}
                  >
                    <span>{isLoading ? 'SENDING INQUIRY...' : 'SEND MESSAGE'}</span>
                    <Icon name="arrow-up-right" size={16} />
                  </button>

                  <div className={styles.statusBox} role="status" aria-live="polite">
                    {status === 'success' && (
                      <p className={styles.statusSuccess}>
                        Thank you! Your message has been sent successfully.
                      </p>
                    )}
                    {status === 'error' && (
                      <p className={styles.statusError}>
                        Something went wrong. Please reach out via email directly.
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <footer className={styles.bottomBar}>
          <span className={styles.copyrightText}>
            © RABIATUL HIKMAH {CURRENT_YEAR} — SAMARINDA, ID
          </span>
          <button
            type="button"
            className={styles.backHomeBtn}
            onClick={() => {
              if (isLanding) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                onNavigate?.('home');
              }
            }}
          >
            <span>{isLanding ? '↑ BACK TO TOP' : '← BACK TO EXHIBITION'}</span>
          </button>
        </footer>
      </div>
    </RootTag>
  );
}
