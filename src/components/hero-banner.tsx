import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

type HeroBannerProps = {
  resume: {
    view: string;
    download: string;
  };
  onProjects: () => void;
  onContact: () => void;
};

const NAME_LETTERS = "RUSHIKESH".split("");

export function HeroBanner({ resume, onProjects, onContact }: HeroBannerProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const portrait = portraitRef.current;
    if (!hero || !portrait) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) return;

    let curX = 0;
    let curY = 0;
    let tgtX = 0;
    let tgtY = 0;
    let raf = 0;

    const tick = () => {
      raf = 0;
      curX += (tgtX - curX) * 0.1;
      curY += (tgtY - curY) * 0.1;
      portrait.style.setProperty("--px", `${curX.toFixed(2)}px`);
      portrait.style.setProperty("--py", `${curY.toFixed(2)}px`);
      portrait.style.setProperty("--pr", `${(curX * 0.08).toFixed(2)}deg`);
      if (Math.abs(tgtX - curX) > 0.05 || Math.abs(tgtY - curY) > 0.05) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      tgtX = Math.max(-1, Math.min(1, nx)) * 14;
      tgtY = Math.max(-1, Math.min(1, ny)) * 6;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      tgtX = 0;
      tgtY = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className="ah-wrap" id="home" aria-label="Introduction">
      <div className={`ah-hero ${ready ? "is-in" : ""}`} ref={heroRef}>
        <div className="ah-glow" aria-hidden="true" />
        <div className="ah-haze" aria-hidden="true" />

        <div className="ah-stage-area">
          <div className="ah-clip">
            <h1 className="ah-name" aria-label="Rushikesh, Software Developer">
              {NAME_LETTERS.map((char, index) => (
                <span key={`${char}-${index}`} style={{ transitionDelay: `${index * 40}ms` }} aria-hidden="true">
                  {char}
                </span>
              ))}
            </h1>
            <span className="ah-tag ah-tag-o" aria-hidden="true">&lt;h1&gt;</span>
            <span className="ah-tag ah-tag-c" aria-hidden="true">&lt;/h1&gt;</span>
          </div>

          <img
            ref={portraitRef}
            className="ah-cut"
            src="/hero-portrait.png"
            alt="Illustrated portrait of Rushikesh Jadhav"
            fetchPriority="high"
          />

          <div className="ah-lede">
            <p className="ah-role">
              <span className="ah-role-line" aria-hidden="true" />
              Software Developer · Full-Stack
            </p>
            <div className="ah-actions">
              <button type="button" className="ah-cta" onClick={onProjects}>
                <span>View my work</span>
                <span className="ah-arw" aria-hidden="true">
                  <ArrowRight />
                  <ArrowRight />
                </span>
              </button>
              <a
                className="ah-link"
                href="/contact"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  onContact();
                }}
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        <aside className="ah-panel" aria-label="Introduction and resume">
          <div className="ah-pbody">
            <p className="ah-intro">
              Hi, I'm <em>Rushikesh</em>. I
              <br />
              build <em>fast, modern</em>
              <br />
              websites for brands,
              <br />
              founders and creators.
            </p>

            <div className="ah-cv">
              <p className="ah-cv-label">Résumé</p>
              <div className="ah-cv-card">
                <div className="ah-cv-tx">
                  <b>Rushikesh Jadhav</b>
                  <span>Software Developer · Pune, India</span>
                </div>
                <a className="ah-cv-btn" href={resume.download} target="_blank" rel="noreferrer">
                  <span>Download CV</span>
                  <span className="ah-arw" aria-hidden="true">
                    <ArrowRight />
                    <ArrowRight />
                  </span>
                </a>
              </div>
              <a className="ah-cv-view" href={resume.view} target="_blank" rel="noreferrer">
                View PDF · Resume
              </a>
            </div>

            <div className="ah-pfoot">
              <div className="ah-avail">
                <p className="ah-label">
                  <span className="dot" aria-hidden="true" />
                  Available for work
                </p>
                <p className="ah-when">Full-time · Remote / Hybrid · 2026</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
