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
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => () => {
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
    const subject = formData.subject.trim();
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      "",
      formData.message.trim(),
    ].join("\n");
    setSent(true);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="wrap">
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
                  <span>Email draft opened</span>
                  <p>
                    Your email app should open with the message filled in — press send there to reach me.
                    If nothing opened, <a href={`mailto:${email}`}>email {email} directly</a>.
                  </p>
                  <button
                    type="button"
                    className="contact-reset-btn"
                    onClick={() => {
                      setSent(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                  >
                    Write another message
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
                    aria-label="Open email app with your message"
                  >
                    <span className="text-swap-sizer" aria-hidden="true">OPEN EMAIL →</span>
                    <span className="text-swap-front" aria-hidden="true">OPEN EMAIL →</span>
                    <span className="text-swap-back" aria-hidden="true">LET'S TALK ↗</span>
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
