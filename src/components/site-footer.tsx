import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { scrollToPosition } from "@/lib/smooth-scroll";

type FooterLink = { label: string; id: string };

type SiteFooterProps = {
  items: FooterLink[];
  email: string;
  github: string;
  linkedin: string;
  phone: string;
  onNavigate: (id: string) => void;
};

const WORDMARK_CHARS = "Rushikesh®".split("");

const PAGE_LINKS: FooterLink[] = [
  { label: "Home", id: "home" },
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export function SiteFooter({ items, email, github, linkedin, phone, onNavigate }: SiteFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [wordVisible, setWordVisible] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const sectionLinks = items.filter((item) => item.id !== "about" && item.id !== "contact");

  useEffect(() => {
    const footer = footerRef.current;
    const inner = innerRef.current;
    if (!footer || !inner) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      inner.style.transform = "";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = footer.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, rect.height)));
      const depth = window.innerWidth <= 767 ? 12 : 28;
      const yPercent = -depth * (1 - progress);
      inner.style.transform = `translate3d(0, ${yPercent.toFixed(2)}%, 0)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      inner.style.transform = "";
    };
  }, []);

  useEffect(() => {
    const node = wordRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setWordVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setWordVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="wrap footer-in" ref={innerRef}>
        <div className="footer-head">
          <h2 className="type-h2 footer-title">
            You reached the end.{" "}
            <button className="footer-title-button" onClick={() => onNavigate("contact")}>
              Let's build what's next.
            </button>
          </h2>
        </div>

        <div className="footer-grid">
          <div className="footer-mail">
            <span className="footer-eyebrow">Say hello</span>
            <a href={`mailto:${email}`} className="footer-big">
              <span>{email}</span>
              <span className="footer-big-ar" aria-hidden="true">
                <ArrowRight />
                <ArrowRight />
              </span>
            </a>
            <div className="footer-now">
              <p>
                <span className="dot" aria-hidden="true" />
                Available for opportunities · 2026
              </p>
              <span>Pune, India · Remote / Hybrid</span>
            </div>
          </div>

          <nav className="footer-cols" aria-label="Footer navigation">
            <div>
              <h3>Pages</h3>
              <ul>
                {PAGE_LINKS.map((item) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => onNavigate(item.id)}>
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Explore</h3>
              <ul>
                {sectionLinks.map((item) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => onNavigate(item.id)}>
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Follow</h3>
              <ul>
                <li>
                  <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
                </li>
                <li>
                  <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                </li>
                <li>
                  <a href={`tel:${phone}`}>Phone</a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div
          className={`footer-wordmark ${wordVisible ? "in" : ""}`}
          ref={wordRef}
          onMouseLeave={() => setHoverIdx(null)}
          aria-hidden="true"
        >
          {WORDMARK_CHARS.map((char, index) => {
            const near = hoverIdx !== null && Math.abs(hoverIdx - index) <= 1;
            return (
              <span className="fwc" key={`${char}-${index}`}>
                <span
                  className={near ? "near" : ""}
                  style={{ transitionDelay: `${index * 45}ms` }}
                  onMouseEnter={() => setHoverIdx(index)}
                >
                  {char}
                </span>
              </span>
            );
          })}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Rushikesh Jadhav</span>
          <span>Built with React + TypeScript</span>
          <button type="button" onClick={() => scrollToPosition(0)}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
