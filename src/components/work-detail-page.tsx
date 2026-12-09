import { ArrowLeft, ArrowUpRight } from "lucide-react";

export type WorkDetailProject = {
  slug: string;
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

type WorkDetailPageProps = {
  project: WorkDetailProject;
  nextProject: WorkDetailProject;
  index: number;
  total: number;
  onBack: () => void;
  onOpenProject: (slug: string) => void;
};

export function WorkDetailPage({
  project,
  nextProject,
  index,
  total,
  onBack,
  onOpenProject,
}: WorkDetailPageProps) {
  return (
    <main className="wd-page">
      <section className="wd-hero" aria-labelledby="work-detail-title">
        <a
          href="/work"
          className="wd-back"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
            event.preventDefault();
            onBack();
          }}
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>All work</span>
        </a>

        <span className="wd-eyebrow">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {project.mark}
        </span>

        <h1 className="type-h2 wd-title" id="work-detail-title">
          {project.title}
        </h1>

        <div className="wd-hero-links">
          {project.live && (
            <a className="wd-cta text-swap" href={project.live} target="_blank" rel="noreferrer">
              <span className="text-swap-sizer" aria-hidden="true">View live site ↗</span>
              <span className="text-swap-front" aria-hidden="true">View live site ↗</span>
              <span className="text-swap-back" aria-hidden="true">Open demo ↗</span>
            </a>
          )}
          {project.github && (
            <a className="wd-cta-ghost" href={project.github} target="_blank" rel="noreferrer">
              <span>Source on GitHub</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      <section className="wd-stage" aria-label={`${project.title} preview`}>
        <img src={project.image} alt={`${project.title} visual overview`} />
      </section>

      <section className="wd-split" aria-label="Project overview and features">
        <div className="wd-left">
          <div className="wd-sticky">
            <h2 className="type-h2 wd-section-title">The problem &amp; build</h2>
            <p className="wd-problem">{project.problem}</p>

            <div className="wd-tech-block">
              <span className="wd-sublabel">Tech stack</span>
              <div className="wd-tech-list">
                {project.tech.map((item) => (
                  <span key={item} className="wd-tech-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="wd-right">
          <div className="wd-metric-row wd-metric-head">
            <span className="wd-sublabel">Core features &amp; engineering challenge</span>
            <span className="wd-count">{String(project.features.length).padStart(2, "0")} highlights</span>
          </div>

          {project.features.map((feature, featureIndex) => (
            <div className="wd-metric-row" key={feature}>
              <div className="wd-metric-main">
                <span className="wd-feature-num">{String(featureIndex + 1).padStart(2, "0")}</span>
                <p className="wd-feature-text">{feature}</p>
              </div>
              <span className="wd-feature-tag">Shipped</span>
            </div>
          ))}

          <div className="wd-metric-row wd-challenge-row">
            <div className="wd-metric-main">
              <span className="wd-feature-num">Challenge</span>
              <p className="wd-feature-text">{project.challenge}</p>
            </div>
            <span className="wd-feature-tag">Architecture</span>
          </div>
        </div>
      </section>

      <section className="wd-next" aria-label="Next project">
        <a
          href={`/work/${nextProject.slug}`}
          className="wd-next-card"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
            event.preventDefault();
            onOpenProject(nextProject.slug);
          }}
        >
          <span className="wd-sublabel">Next project · {nextProject.mark}</span>
          <div className="wd-next-row">
            <span className="type-h2 wd-next-title">{nextProject.title}</span>
            <ArrowUpRight className="wd-next-arrow" aria-hidden="true" />
          </div>
        </a>
      </section>
    </main>
  );
}
