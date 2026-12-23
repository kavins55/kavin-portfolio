import { useState } from 'react';
import { ArrowUpRight, Copy, Check, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { SITE } from '../data/portfolio';
import Reveal from './Reveal';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: 'Reels / Short-Form Edit',
    details: '',
  });
  const [copied, setCopied] = useState(false);

  const buildBriefText = () =>
    [
      `Hi ${SITE.fullName},`,
      '',
      `Name: ${form.name || '—'}`,
      `Email: ${form.email || '—'}`,
      `Project Type: ${form.projectType}`,
      `Brief: ${form.details || '—'}`,
    ].join('\n');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Video Editing Inquiry — ${form.projectType}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${SITE.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <Reveal>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Contact
          </div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            Have raw footage ready? Let’s cut it.
          </h2>
          <p className="section-subtitle">
            Share your footage link, reference style, and deadline — I’ll respond with a
            clear plan, timeline, and turnaround quote.
          </p>

          <div className="contact-links">
            <a href={`mailto:${SITE.contact.email}`} className="contact-link-row">
              <span className="contact-link-left">
                <Mail size={16} />
                {SITE.contact.email}
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={SITE.contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="contact-link-row"
            >
              <span className="contact-link-left">
                <MessageCircle size={16} />
                WhatsApp ({SITE.contact.phoneDisplay})
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={SITE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-link-row"
            >
              <span className="contact-link-left">
                <Linkedin size={16} />
                LinkedIn
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={SITE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="contact-link-row"
            >
              <span className="contact-link-left">
                <Github size={16} />
                GitHub
              </span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={110}>
          <form className="brief-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@brand.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="projectType">Project Type</label>
            <select
              id="projectType"
              value={form.projectType}
              onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            >
              <option>Reels / Short-Form Edit</option>
              <option>Logo Reveal / Brand Sting</option>
              <option>YouTube / Long-Form Edit</option>
              <option>Color Grading &amp; Sound Mix</option>
              <option>Monthly Retainer</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="details">Project Brief</label>
            <textarea
              id="details"
              placeholder="Share the number of videos, target duration, style reference, or Google Drive footage link..."
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              required
            />
          </div>

          <div className="form-footer">
            <button type="submit" className="btn btn-accent">
              Send Project Brief
              <ArrowUpRight size={15} />
            </button>

            <button type="button" className="btn btn-ghost" onClick={handleCopy}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Brief Copied' : 'Copy Brief'}
            </button>
          </div>
          {copied && <div className="toast">Ready to paste into WhatsApp or Instagram DM.</div>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
