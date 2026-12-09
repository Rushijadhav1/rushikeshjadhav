import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";

type ContactPageProps = {
  email: string;
  github: string;
  linkedin: string;
  phone: string;
};

export function ContactPage({ email, github, linkedin, phone }: ContactPageProps) {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const submitTimer = useRef<number | null>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (submitTimer.current !== null) window.clearTimeout(submitTimer.current);
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    submitTimer.current = window.setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 650);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="wrap">
          <div className="eyebrow">Contact / Available 2026</div>
          <h1 className="contact-hero-title" id="contact-title">
            <span className="contact-hero-muted">Have a project in mind, a role to discuss, </span>
            <span>or want to build together?</span>
            <span className="contact-hero-muted"> Drop a message anytime.</span>
          </h1>
        </div>
      </section>

      <section className="contact-board" aria-label="Contact channels and message form">
        <div className="wrap contact-board-grid">
          <div className="contact-panel contact-panel-channels">
            <div className="contact-panel-head">
              <h2>Find me here</h2>
            </div>

            <div className="contact-panel-body">
              <div className="contact-channel-row">
                <span className="contact-channel-label">Email</span>
                <div className="contact-channel-value">
                  <a href={`mailto:${email}`}>{email}</a>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              <a className="contact-channel-row contact-channel-link" href={github} target="_blank" rel="noreferrer">
                <span className="contact-channel-label">GitHub</span>
                <span className="contact-channel-value">github.com/Rushijadhav1 ↗</span>
              </a>

              <a className="contact-channel-row contact-channel-link" href={linkedin} target="_blank" rel="noreferrer">
                <span className="contact-channel-label">LinkedIn</span>
                <span className="contact-channel-value">linkedin.com/in/rushi-jadhav534 ↗</span>
              </a>

              <a className="contact-channel-row contact-channel-link" href={`tel:${phone}`}>
                <span className="contact-channel-label">Phone</span>
                <span className="contact-channel-value">{phone}</span>
              </a>

              <div className="contact-channel-row">
                <span className="contact-channel-label">Location</span>
                <span className="contact-channel-value">Pune, India · Remote / Hybrid</span>
              </div>

              <div className="contact-status-note">
                <span className="dot" />
                <span>Available for new opportunities · Replies within 24 hours</span>
              </div>
            </div>
          </div>

          <div className="contact-panel">
            <div className="contact-panel-head">
              <h2>Send a message</h2>
            </div>

            <div className="contact-panel-body">
              {sent ? (
                <div className="sent" role="status">
                  <Check className="size-8" />
                  <span>Message received</span>
                  <p>Thanks for reaching out — I'll reply within 24 hours.</p>
                  <button
                    type="button"
                    className="contact-reset-btn"
                    onClick={() => {
                      setSent(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="contact-editorial-form" onSubmit={submit}>
                  <div className="contact-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="What would you like to build?"
                      value={formData.subject}
                      onChange={(event) => setFormData({ ...formData, subject: event.target.value })}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Tell me a little about your project or role..."
                      value={formData.message}
                      onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit text-swap"
                    disabled={submitting}
                    aria-label={submitting ? "Sending message" : "Send message"}
                  >
                    <span className="text-swap-sizer" aria-hidden="true">
                      {submitting ? "SENDING..." : "SEND MESSAGE →"}
                    </span>
                    <span className="text-swap-front" aria-hidden="true">
                      {submitting ? "SENDING..." : "SEND MESSAGE →"}
                    </span>
                    <span className="text-swap-back" aria-hidden="true">
                      {submitting ? "SENDING..." : "LET'S BUILD ↗"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
