import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { resizeSmoothScroll, scrollToPosition } from "@/lib/smooth-scroll";
import { responsiveImageAttrs } from "@/lib/image-url";

export type WorkProject = {
  slug: string;
  title: string;
  mark: string;
  image: string;
  live?: string;
  github?: string;
};

type WorkPageProps = {
  projects: WorkProject[];
  onOpenProject: (slug: string) => void;
};

type Filter = "all" | "live" | "source";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "live", label: "Live demos" },
  { id: "source", label: "Source" },
];

const MIN_PCT = (5 / 12) * 100;
const MAX_PCT = (7 / 12) * 100;

function filterProjects(projects: WorkProject[], id: Filter) {
  if (id === "live") return projects.filter((project) => Boolean(project.live));
  if (id === "source") return projects.filter((project) => Boolean(project.github));
  return projects;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function GeometricPattern({ isEllipse }: { isEllipse: boolean }) {
  return isEllipse ? (
    <svg className="work-geo-svg" aria-hidden="true">
      <ellipse
        cx="50%"
        cy="50%"
        rx="50%"
        ry="50%"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="work-geo-svg" aria-hidden="true">
      <line
        x1="0"
        y1="0"
        x2="100"
        y2="100"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 4"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1="100"
        y1="0"
        x2="0"
        y2="100"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function WorkPage({ projects, onOpenProject }: WorkPageProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const heroRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const didMountFilter = useRef(false);

  const visibleProjects = filterProjects(projects, filter);

  useLayoutEffect(() => {
    if (!didMountFilter.current) {
      didMountFilter.current = true;
      return;
    }
    const hero = heroRef.current;
    if (!hero) return;
    const headerHeight = window.matchMedia("(max-width: 980px)").matches ? 66 : 76;
    const targetTop = window.scrollY + hero.getBoundingClientRect().bottom - headerHeight;
    resizeSmoothScroll();
    scrollToPosition(Math.max(0, targetTop));
  }, [filter]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wideQuery = window.matchMedia("(min-width: 768px)");

    let raf = 0;
    const updateWidths = () => {
      raf = 0;
      const isWide = wideQuery.matches;
      visibleProjects.forEach((_, idx) => {
        const col = colRefs.current[idx];
        const row = rowRefs.current[idx];
        if (!col || !row) return;
        if (!isWide || reduced) {
          col.style.width = "";
          return;
        }
        const prev = idx > 0 ? rowRefs.current[idx - 1] : null;
        const currRect = row.getBoundingClientRect();
        const vh = window.innerHeight || 1;

        const enterProgress = prev
          ? clamp01(-prev.getBoundingClientRect().top / Math.max(1, prev.getBoundingClientRect().height))
          : clamp01((vh - currRect.top) / Math.max(1, vh));

        const exitProgress = clamp01(-currRect.top / Math.max(1, currRect.height));
        const widthPct = exitProgress > 0.001
          ? MAX_PCT + (MIN_PCT - MAX_PCT) * exitProgress
          : MIN_PCT + (MAX_PCT - MIN_PCT) * enterProgress;
        col.style.width = `${widthPct.toFixed(4)}%`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateWidths);
    };

    raf = requestAnimationFrame(updateWidths);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    wideQuery.addEventListener("change", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wideQuery.removeEventListener("change", onScroll);
    };
  }, [visibleProjects]);

  return (
    <main className="work-page">
      <section className="work-hero" ref={heroRef} aria-labelledby="work-title">
        <h1 className="type-h2 work-title" id="work-title">
          <span className="work-title-strong">Work</span>
          <span className="work-title-muted"> built to solve. </span>
          <span className="work-title-strong">Work</span>
          <span className="work-title-muted"> made to ship. </span>
          <span className="work-title-strong">Work</span>
          <span className="work-title-muted"> that keeps evolving.</span>
        </h1>
      </section>

      <section className="work-filter-wrap" aria-label="Work filters">
        <div className="work-filter" role="group" aria-label="Project categories">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            const count = filterProjects(projects, item.id).length;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                className={`work-filter-button ${active ? "active" : ""}`}
                onClick={() => setFilter(item.id)}
              >
                <span className="work-filter-label">{item.label}</span>
                <span className="work-filter-count">{count}</span>
                {active && <span className="work-filter-bar" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </section>

      <section className="work-list" aria-label="Project list">
        {visibleProjects.map((project, index) => {
          const thumbLeft = index % 2 === 0;
          const isEllipse = (index + 1) % 2 === 0;
          const numLabel = String(index + 1).padStart(2, "0");

          const primaryColumn = (
            <div
              className="work-row-primary"
              ref={(el) => {
                colRefs.current[index] = el;
              }}
            >
              <div className="work-row-head">
                <div className="work-row-meta">
                  <span className="work-row-index">{numLabel} / {project.mark}</span>
                  <h2 className="type-h3 work-row-title">{project.title}</h2>
                </div>
                <a
                  className="work-details-btn text-swap"
                  href={`/work/${project.slug}`}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                    event.preventDefault();
                    event.stopPropagation();
                    onOpenProject(project.slug);
                  }}
                >
                  <span className="text-swap-sizer" aria-hidden="true">View details</span>
                  <span className="text-swap-front" aria-hidden="true">View details</span>
                  <span className="text-swap-back" aria-hidden="true">Open case ↗</span>
                </a>
              </div>

              <div className="work-row-media">
                <img
                  {...responsiveImageAttrs(project.image, 900)}
                  sizes="(max-width: 767px) 92vw, 48vw"
                  alt={`${project.title} project preview`}
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
                <span className="work-row-badge" aria-hidden="true">{project.mark}</span>
              </div>
            </div>
          );

          return (
            <article
              key={project.slug}
              ref={(el) => {
                rowRefs.current[index] = el as HTMLDivElement | null;
              }}
              className="work-row"
              onClick={() => onOpenProject(project.slug)}
            >
              <div className="work-row-mobile">
                <div className="work-row-head">
                  <div className="work-row-meta">
                    <span className="work-row-index">{numLabel} / {project.mark}</span>
                    <h2 className="type-h3 work-row-title">{project.title}</h2>
                  </div>
                  <a
                    className="work-details-btn text-swap"
                    href={`/work/${project.slug}`}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                      event.preventDefault();
                      event.stopPropagation();
                      onOpenProject(project.slug);
                    }}
                  >
                    <span className="text-swap-sizer" aria-hidden="true">View details</span>
                    <span className="text-swap-front" aria-hidden="true">View details</span>
                    <span className="text-swap-back" aria-hidden="true">Open case ↗</span>
                  </a>
                </div>
                <div className="work-row-media">
                  <img
                    {...responsiveImageAttrs(project.image, 900)}
                    sizes="(max-width: 767px) 92vw, 48vw"
                    alt={`${project.title} project preview`}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                  <span className="work-row-badge" aria-hidden="true">{project.mark}</span>
                </div>
                <div className="work-geo-mobile" aria-hidden="true">
                  <GeometricPattern isEllipse={isEllipse} />
                </div>
              </div>

              <div className="work-row-desktop">
                {thumbLeft ? (
                  <>
                    <div className="work-geo-desktop work-geo-left" aria-hidden="true">
                      <GeometricPattern isEllipse={isEllipse} />
                    </div>
                    {primaryColumn}
                  </>
                ) : (
                  <>
                    {primaryColumn}
                    <div className="work-geo-desktop work-geo-right" aria-hidden="true">
                      <GeometricPattern isEllipse={isEllipse} />
                    </div>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
