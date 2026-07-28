import { useState } from 'react';
import Icon from '../Icon/Icon';
import { contact } from '../../data/contact';
import styles from './Contact.module.css';

// Pesan dari form ini dikirim lewat FormSubmit (formsubmit.co) — layanan
// gratis buat nerima submit form di situs statis tanpa perlu bikin
// backend sendiri. Alamat tujuannya diambil dari data/contact.js dan
// TIDAK pernah dirender sebagai teks di halaman ini.
//
// PENTING sebelum pakai: submit pertama ke alamat email ini akan
// membuat FormSubmit mengirim satu email "Confirm form activation" ke
// rabiatulhikmah41@gmail.com — itu wajib diklik sekali biar submit
// berikutnya beneran nyampe ke inbox. Setelah diaktifkan, ini jalan
// terus tanpa perlu disetel ulang.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(contact.email)}`;

const initialForm = { name: '', email: '', message: '' };
// STATUS: 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot: kalau field ini keisi, hampir pasti itu bot, jadi pura-pura
    // sukses aja tanpa benar-benar kirim apa-apa.
    if (event.target._honey.value) {
      setStatus('success');
      setForm(initialForm);
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Pesan baru dari ${form.name} lewat portfolio`,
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

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>Contact</p>
        <h2 className={styles.heading}>Let's work together</h2>

        <div className={styles.panel}>
          <div className={styles.info}>
            <p className={styles.infoText}>
              I'm always open to discussing new projects, collaborations, or
              opportunities to be part of your vision. Drop a message and
              I'll get back to you as soon as I can.
            </p>

            <div className={styles.links}>
              <a
                href={contact.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkItem}
              >
                <span className={styles.linkIcon}>
                  <Icon name="linkedin" size={17} />
                </span>
                {contact.linkedin.label}
              </a>
              <a
                href={contact.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkItem}
              >
                <span className={styles.linkIcon}>
                  <Icon name="github" size={17} />
                </span>
                {contact.github.label}
              </a>
              <span className={styles.linkItem}>
                <span className={styles.linkIcon}>
                  <Icon name="map-pin" size={17} />
                </span>
                {contact.location}
              </span>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {/* Honeypot anti-spam — tersembunyi dari user beneran */}
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              className={styles.honey}
              aria-hidden="true"
            />

            <div className={styles.field}>
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="john@gmail.com"
                value={form.email}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Icon name="loader" size={16} className={styles.spin} />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Icon name="arrow-right" size={16} />
                </>
              )}
            </button>

            <div className={styles.statusRow} role="status" aria-live="polite">
              {status === 'success' && (
                <p className={`${styles.statusMsg} ${styles.statusSuccess}`}>
                  <Icon name="check-circle" size={16} />
                  Thanks! Your message is on its way — I'll reply soon.
                </p>
              )}
              {status === 'error' && (
                <p className={`${styles.statusMsg} ${styles.statusError}`}>
                  <Icon name="alert-circle" size={16} />
                  Something went wrong. Please try again in a moment.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} Rabiatul Hikmah
      </footer>
    </section>
  );
}
