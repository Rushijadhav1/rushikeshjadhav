import { useEffect, useRef, useState } from "react";
import { responsiveImageAttrs } from "@/lib/image-url";

type ShowcaseProject = {
  title: string;
  problem: string;
  tech: string[];
  features: string[];
  challenge: string;
  mark: string;
  image: string;
  live?: string;
  github?: string;
};

type ProjectShowcaseProps = {
  projects: ShowcaseProject[];
  onWork: () => void;
};

export function ProjectShowcase({ projects, onWork }: ProjectShowcaseProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const giantRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 981px)").matches);
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const wideQuery = window.matchMedia("(min-width: 981px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setWide(wideQuery.matches);
      setReduced(motionQuery.matches);
    };
    wideQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    return () => {
      wideQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const wrap = wrapRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    const giant = giantRef.current;
    if (!wrap || !sticky || !track || !giant) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = wrap.getBoundingClientRect();
      const stickyHeight = sticky.offsetHeight || window.innerHeight;
      const total = Math.max(1, rect.height - stickyHeight);
      const ratio = Math.min(1, Math.max(0, -rect.top / total));

      if (wide) {
        const trackShift = (2 * ratio - 1) * 40;
        const startShift = window.innerWidth * 0.2;
        const life = giant.querySelector<HTMLElement>("[data-life]");
        const lifeCenter = life
          ? life.getBoundingClientRect().left - giant.getBoundingClientRect().left + life.getBoundingClientRect().width / 2
          : giant.scrollWidth / 2;
        const endShift = window.innerWidth / 2 - lifeCenter;
        const giantShift = ratio <= 0.5
          ? startShift * (1 - 2 * ratio)
          : endShift * (2 * ratio - 1);
        track.style.transform = `translate3d(${trackShift}vw, 0, 0)`;
        giant.style.transform = `translate3d(${giantShift}px, 0, 0)`;
        return;
      }

      const maxShift = Math.max(0, track.scrollWidth - sticky.clientWidth);
      const trackShiftPx = -ratio * maxShift;
      track.style.transform = `translate3d(${trackShiftPx}px, 0, 0)`;
      giant.style.transform = "";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onScroll) : null;
    resizeObserver?.observe(track);
    resizeObserver?.observe(sticky);

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      track.style.transform = "";
      giant.style.transform = "";
    };
  }, [wide, reduced, projects.length]);

  return (
    <section className="section showcase-section" id="featured-projects" aria-label="Ideas Into Reality">
      <div className="showcase-viewport-wrap" ref={wrapRef}>
        <div className="showcase-sticky" ref={stickyRef}>
          <div className="showcase-giant" ref={giantRef} aria-hidden="true">
            IDEAS INTO <span data-life>REALITY</span>
          </div>

          <div className="showcase-track" ref={trackRef}>
            {projects.map((project) => (
              <article className="showcase-card" key={project.title}>
                <div className="showcase-card-top">
                  <span>{project.mark}</span>
                </div>
                <div className="showcase-card-visual">
                  <img
                    {...responsiveImageAttrs(project.image, 640)}
                    sizes="(max-width: 700px) 78vw, 340px"
                    alt={`${project.title} preview`}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <h3 className="showcase-card-title">{project.title}</h3>
                <div className="showcase-card-links">
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                </div>
              </article>
            ))}
          </div>

          <div className="showcase-bottom">
            <a
              className="showcase-cta text-swap"
              href="/work"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                event.preventDefault();
                onWork();
              }}
              aria-label="View all work"
            >
              <span className="text-swap-sizer" aria-hidden="true">VIEW ALL WORK</span>
              <span className="text-swap-front" aria-hidden="true">VIEW ALL WORK</span>
              <span className="text-swap-back" aria-hidden="true">LET'S GO ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
