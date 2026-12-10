import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

type AboutProject = {
  title: string;
  tech: string[];
};

type AboutPageProps = {
  email: string;
  projects: AboutProject[];
  skillGroupCount: number;
  onWork: () => void;
  onContact: () => void;
};

// Placeholder stock photos from Unsplash; replace with personal studio/portrait photos later.
const ABOUT_IMAGES = {
  desk: "/about-desk.webp",
  sketch: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fm=webp&fit=crop&w=800&q=78",
  layout: "/about-code.webp",
  collab: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fm=webp&fit=crop&w=800&q=78",
  closing: "/about-portrait.webp",
};

const STACK_KEYS = [
  "Next.js",
  "TypeScript",
  "React.js",
  "Tailwind CSS",
  "shadcn/ui",
  "Convex",
  "Better Auth",
  "PostgreSQL",
  "React",
];

const PRINCIPLES = [
  {
    index: "01 / 04",
    statement: "Clarity. Every interface removes friction.",
    detail: "Layouts, state flows, and typography structured so users always know the next action.",
  },
  {
    index: "02 / 04",
    statement: "Precision. From component to API.",
    detail: "Responsive breakpoints, type safety, and edge-case handling verified across desktop and mobile.",
  },
  {
    index: "03 / 04",
    statement: "Architecture. Built to scale cleanly.",
    detail: "Modular React components, normalized schemas, and reliable auth layers that stay maintainable.",
  },
  {
    index: "04 / 04",
    statement: "Performance. Fast, fluid, dependable.",
    detail: "Clean queries, lean bundles, and automated tests so products hold up under real usage.",
  },
];

function computeStackTally(projects: AboutProject[]) {
  const counts = new Map<string, number>();
  projects.forEach((project) => {
    const seen = new Set<string>();
    project.tech.forEach((raw) => {
      const normalized = raw === "React" ? "React.js" : raw;
      if (!seen.has(normalized)) {
        seen.add(normalized);
        counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
      }
    });
  });
  return STACK_KEYS
    .filter((key) => key !== "React")
    .map((name) => ({ name, count: counts.get(name) ?? 0 }))
    .filter((item) => item.count > 0);
}

export function AboutPage({ email, projects, skillGroupCount, onWork, onContact }: AboutPageProps) {
  const pageRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLParagraphElement>(null);
  const [heroReady, setHeroReady] = useState(false);

  const stackTally = computeStackTally(projects);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(root.querySelectorAll<HTMLElement>("[data-ab-reveal]"));
    if (reduced) {
      reveals.forEach((el) => el.classList.add("in"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      reveals.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wideQuery = window.matchMedia("(min-width: 901px)");
    const principles = Array.from(root.querySelectorAll<HTMLElement>("[data-ab-pr]"));

    if (reduced) {
      principles.forEach((row) => {
        row.classList.add("done");
        row.querySelectorAll<HTMLElement>(".ab-w").forEach((word) => {
          word.style.opacity = "1";
        });
      });
      if (frameRef.current) frameRef.current.style.width = "100%";
      if (capRef.current) capRef.current.style.opacity = wideQuery.matches ? "0" : "1";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const frame = frameRef.current;
      const cap = capRef.current;
      const stage = stageRef.current;

      if (frame && stage) {
        if (wideQuery.matches) {
          const rect = stage.getBoundingClientRect();
          const total = Math.max(1, rect.top + window.scrollY - 90);
          const ratio = Math.min(1, Math.max(0, window.scrollY / total));
          frame.style.width = `${64 + 36 * ratio}%`;
          if (cap) {
            const gap = frame.getBoundingClientRect().left - cap.getBoundingClientRect().right;
            cap.style.opacity = String(Math.min(1, Math.max(0, (gap - 8) / 48)));
          }
        } else {
          frame.style.width = "100%";
          if (cap) cap.style.opacity = "1";
        }
      }

      const vh = window.innerHeight || 1;
      principles.forEach((row) => {
        const rect = row.getBoundingClientRect();
        const start = vh * 0.84;
        const end = vh * 0.36;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
        const words = row.querySelectorAll<HTMLElement>(".ab-w");
        const cursor = progress * (words.length + 2);
        words.forEach((word, idx) => {
          const opacity = Math.min(1, Math.max(0.16, 0.16 + (cursor - idx) * 0.84));
          word.style.opacity = String(opacity);
        });
        row.classList.toggle("done", progress > 0.92);
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    wideQuery.addEventListener("change", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wideQuery.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <main className="ab-page" ref={pageRef}>
      <section className="ab-hero" aria-labelledby="about-title">
        <div className="wrap">
          <div className="ab-top">
            <h1 className={`ab-h1 ${heroReady ? "in" : ""}`} id="about-title">
              <span className="ab-ln"><span>I design interfaces,</span></span>{" "}
              <span className="ab-ln"><span>then I engineer them.</span></span>
            </h1>

            <div className={`ab-lead ab-rv ${heroReady ? "in" : ""}`}>
              <p className="ab-lead-copy">
                I'm Rushikesh Jadhav, a full-stack developer based in Pune. I take products from architecture and UI
                design to deployment and iteration, so the person designing the experience is the one shipping the code.
              </p>
              <a
                className="ab-btn acc"
                href="/contact"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  onContact();
                }}
              >
                <span>Start a project</span>
                <span className="ab-btn-ic" aria-hidden="true">
                  <ArrowRight />
                  <ArrowRight />
                </span>
              </a>
            </div>
          </div>

          <div className="ab-stage" ref={stageRef}>
            <p className="ab-cap" ref={capRef}>
              <b>Rushikesh Jadhav</b>
              <br />
              Full-Stack Software Developer
              <br />
              Pune, India · Remote / Hybrid
              <br />
              <br />
              {projects.length} shipped projects
              <br />
              {skillGroupCount} core disciplines
            </p>
            <div className={`ab-frame ${heroReady ? "in" : ""}`} ref={frameRef}>
              <img
                src={ABOUT_IMAGES.desk}
                width={1440}
                height={812}
                alt="Rushikesh working at his developer workstation building SafarOrbit"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ab-story" aria-labelledby="ab-story-title">
        <div className="wrap ab-story-in">
          <h2 className="ab-h2 ab-rv" id="ab-story-title" data-ab-reveal>
            <span className="ab-ln"><span>One developer,</span></span>{" "}
            <span className="ab-ln"><span>start to ship</span></span>
          </h2>

          <div className="ab-story-tx">
            <p className="ab-story-lead ab-rv" data-ab-reveal>
              I build responsive web applications, ERP systems, admin consoles, and AI-assisted platforms — turning
              complex requirements into clean, reliable software.
            </p>
            <p className="ab-rv" data-ab-reveal>
              Every build starts with clear requirements, data modeling, and component structure before writing UI. I
              pair React.js, Next.js, and TypeScript on the frontend with Node.js, Java, PostgreSQL,
              Convex, and Better Auth on the backend.
            </p>
            <p className="ab-rv" data-ab-reveal>
              Across internships at Vighnarajendra Software and Starsoftech Pvt. Ltd., alongside my MCA at D.Y. Patil
              Agricultural and Technical University, I have delivered production modules with automated testing and Git
              workflows.
            </p>

            <ul className="ab-plats ab-rv" data-ab-reveal aria-label="Core technologies across shipped projects">
              {stackTally.map((item) => (
                <li key={item.name}>
                  <b>{item.name}</b>
                  <span className="ab-mono">{String(item.count).padStart(2, "0")}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ab-prn" aria-labelledby="ab-prn-title">
        <div className="wrap">
          <div className="ab-shead">
            <h2 className="ab-h2 ab-rv" id="ab-prn-title" data-ab-reveal>
              <span className="ab-ln"><span>What I hold to</span></span>
            </h2>
            <div className="ab-shead-r ab-rv" data-ab-reveal>
              <p>Four engineering standards every product has to meet before it goes live.</p>
            </div>
          </div>

          <ol className="ab-pr-list">
            {PRINCIPLES.map((item) => (
              <li className="ab-pr" key={item.index} data-ab-pr>
                <span className="ab-pr-k">{item.index}</span>
                <p className="ab-pr-s">
                  {item.statement.split(" ").map((word, idx) => (
                    <span className="ab-w" key={`${item.index}-${idx}`}>
                      {word}{" "}
                    </span>
                  ))}
                </p>
                <p className="ab-pr-d">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ab-shots" aria-labelledby="ab-shots-title">
        <div className="wrap">
          <div className="ab-shead">
            <h2 className="ab-h2 ab-rv" id="ab-shots-title" data-ab-reveal>
              <span className="ab-ln"><span>Behind the work</span></span>
            </h2>
            <div className="ab-shead-r ab-rv" data-ab-reveal>
              <p>Structure first, then clean interfaces, then tested production code.</p>
              <a
                className="ab-tl"
                href="/work"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  onWork();
                }}
              >
                See the work
              </a>
            </div>
          </div>

          <div className="ab-shots-g">
            <figure className="ab-rv" data-ab-reveal>
              <div className="ab-ph">
                <img
                  src={ABOUT_IMAGES.sketch}
                  alt="Planning UI wireframes and layout flow before coding"
                  loading="lazy"
                />
              </div>
              <figcaption className="ab-shot-cap">Planning flows and interface structure before writing code</figcaption>
            </figure>

            <figure className="ab-rv" data-ab-reveal>
              <div className="ab-ph">
                <img
                  src={ABOUT_IMAGES.layout}
                  alt="Type-safe frontend and backend code in editor"
                  loading="lazy"
                />
              </div>
              <figcaption className="ab-shot-cap">Type-safe full-stack implementation across frontend and APIs</figcaption>
            </figure>

            <figure className="ab-rv" data-ab-reveal>
              <div className="ab-ph">
                <img
                  src={ABOUT_IMAGES.collab}
                  alt="Verifying responsive builds across viewports"
                  loading="lazy"
                />
              </div>
              <figcaption className="ab-shot-cap">Testing responsive behavior and shipping reliable builds</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="ab-closing" aria-labelledby="ab-cta-title">
        <div className="wrap ab-closing-grid">
          <div className="ab-cl-t">
            <h2 className="ab-h2 ab-rv" id="ab-cta-title" data-ab-reveal>
              <span className="ab-ln"><span>Tell me about</span></span>{" "}
              <span className="ab-ln"><span>the website</span></span>{" "}
              <span className="ab-ln"><span><em>you need.</em></span></span>
            </h2>

            <div className="ab-cl-row">
              <a
                className="ab-btn acc"
                href="/contact"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  onContact();
                }}
              >
                <span>Start a project</span>
                <span className="ab-btn-ic" aria-hidden="true">
                  <ArrowRight />
                  <ArrowRight />
                </span>
              </a>

              <span className="ab-cl-meta">
                <span className="dot" />
                <b>Available for opportunities · {new Date().getFullYear()}</b>
                <br />
                <a href={`mailto:${email}`}>{email}</a>
              </span>
            </div>
          </div>

          <div className="ab-cl-i">
            <img
              src={ABOUT_IMAGES.closing}
              alt="Rushikesh Jadhav smiling at his workspace"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
