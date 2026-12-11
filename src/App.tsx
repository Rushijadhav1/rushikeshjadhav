import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  Atom,
  Braces,
  Briefcase,
  Cloud,
  Code2,
  Coffee,
  Component,
  Database,
  GitBranch,
  Home,
  Layers,
  Lock,
  MessageCircle,
  Palette,
  Server,
  ShieldCheck,
  TestTube2,
  User,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { AboutPage } from "@/components/about-page";
import { ContactPage } from "@/components/contact-page";
import { HeroBanner } from "@/components/hero-banner";
import { PageLoader } from "@/components/page-loader";
import { ProjectShowcase } from "@/components/project-showcase";
import { SiteHeader, StatusCard } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WorkDetailPage } from "@/components/work-detail-page";
import { WorkPage } from "@/components/work-page";
import { Badge } from "@/components/ui/badge";
import { sizedImageUrl } from "@/lib/image-url";
import {
  initSmoothScroll,
  resizeSmoothScroll,
  scrollToElement,
  scrollToPosition,
} from "@/lib/smooth-scroll";

const EMAIL = "jrushikesh847@gmail.com";
const GITHUB = "https://github.com/Rushijadhav1";
const LINKEDIN = "https://linkedin.com/in/rushi-jadhav534";
const RESUME = {
  view: "https://drive.google.com/file/d/1lEd5rJY6GH2Ra_GUHC7VKMMhEdEr5WLv/view?usp=drivesdk",
  download: "https://drive.google.com/uc?export=download&id=1lEd5rJY6GH2Ra_GUHC7VKMMhEdEr5WLv",
};

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Tech Stack", id: "tech-stack" },
  { label: "Featured Projects", id: "featured-projects" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

const HEADER_LINKS = [
  { label: "Home", id: "home", icon: Home },
  { label: "Work", id: "work", icon: Briefcase },
  { label: "About", id: "about", icon: User },
  { label: "Contact", id: "contact", icon: MessageCircle },
];

type TechItem = { name: string; icon: LucideIcon };
type SkillGroup = { title: string; icon: LucideIcon; items: TechItem[] };

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend Development",
    icon: Layers,
    items: [
      { name: "React.js", icon: Atom },
      { name: "Next.js", icon: Layers },
      { name: "TypeScript", icon: Braces },
      { name: "JavaScript", icon: Code2 },
      { name: "HTML5", icon: Code2 },
      { name: "CSS3", icon: Palette },
      { name: "Tailwind CSS", icon: Wind },
      { name: "Bootstrap", icon: Layers },
      { name: "shadcn/ui", icon: Component },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    items: [
      { name: "Java", icon: Coffee },
      { name: "Node.js", icon: Server },
      { name: "Express.js", icon: Server },
      { name: "REST APIs", icon: Layers },
      { name: "Spring Security", icon: ShieldCheck },
    ],
  },
  {
    title: "Database & Authentication",
    icon: Database,
    items: [
      { name: "PostgreSQL", icon: Database },
      { name: "MySQL", icon: Database },
      { name: "Convex", icon: Database },
      { name: "SQL", icon: Database },
      { name: "Better Auth", icon: ShieldCheck },
      { name: "JWT", icon: Lock },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    items: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "Postman", icon: Layers },
      { name: "Vercel", icon: Cloud },
      { name: "Cloudflare R2", icon: Cloud },
      { name: "VS Code", icon: Code2 },
      { name: "Payload CMS", icon: Component },
      { name: "Playwright", icon: TestTube2 },
      { name: "Vitest", icon: TestTube2 },
    ],
  },
];

type Project = {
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

const PROJECTS: Project[] = [
  {
    slug: "safarorbit",
    title: "SafarOrbit",
    problem: "Planning a trip usually means juggling maps, weather, budgets and bookings across too many tabs. SafarOrbit brings them into one AI-assisted planner.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Convex", "Better Auth", "Groq AI", "Geoapify", "Open-Meteo", "Leaflet", "Vercel"],
    features: [
      "Generates personalized itineraries with estimated trip budgets.",
      "Destination discovery with interactive maps and live weather updates.",
      "Authentication, trip management and sharing between travellers.",
      "Exports complete itineraries as PDF files.",
    ],
    challenge: "Combining AI-generated plans with live map, weather and budget data into one coherent, shareable itinerary.",
    mark: "AI / TRAVEL",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1400&q=80",
    live: "https://safarorbit.vercel.app/",
    github: GITHUB,
  },
  {
    slug: "campusfix",
    title: "CampusFix",
    problem: "Campus maintenance requests were scattered across channels with no clear ownership, prioritization or secure handling of the photos students attach.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Authentication", "Automated Testing"],
    features: [
      "Complaint management with typed categories and status tracking.",
      "Authentication for students and maintenance staff.",
      "Private attachments linked securely to each complaint.",
      "Automated testing across the core reporting workflows.",
    ],
    challenge: "Keeping complaint data and private attachments isolated while keeping the reporting flow quick for students.",
    mark: "CAMPUS OPS",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80",
    live: "http://campusfix-web-479887547008.s3-website.ap-south-1.amazonaws.com",
    github: "https://github.com/Rushekesh01/CampusFix",
  },
  {
    slug: "ai-agent-builder-platform",
    title: "AI Agent Builder Platform",
    problem: "Building configurable AI agent workflows requires cohesive authentication, user state, token tracking and extensible UI panels in one workspace.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Clerk", "Convex", "Recharts"],
    features: [
      "Authentication flows powered by Clerk sign-in and sign-up routes.",
      "Real-time Convex schema managing user profiles, subscription tiers and token balances.",
      "Modular dashboard UI built with Tailwind CSS, shadcn/ui, resizable panels and Recharts.",
      "Command palette search and responsive hook utilities.",
    ],
    challenge: "Synchronizing user sign-up state and token quota persistence cleanly between Clerk authentication and Convex mutations.",
    mark: "AI / PLATFORM",
    image: "/ai-agent-builder.webp",
    github: "https://github.com/Rushijadhav1/AI-Agent-Builder-Platform",
  },
  {
    slug: "maharashtra-heritage",
    title: "Maharashtra Heritage",
    problem: "Exploring Maharashtra's historic forts, caves and temples across districts is fragmented without structured regional discovery and direct inquiry workflows.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "React Router", "Axios", "REST APIs", "PostgreSQL"],
    features: [
      "Multi-page React Router navigation across Home, Collections, Details, Services, About and Contact.",
      "Structured catalog of Maharashtra heritage sites browsable by category and dynamic slug routes.",
      "Axios REST API integration backed by PostgreSQL persistence for visitor inquiries.",
      "Responsive interface built with TypeScript and Tailwind CSS.",
    ],
    challenge: "Organizing a large catalog of regional heritage sites with clean dynamic detail routing and full-stack form persistence.",
    mark: "FULL-STACK",
    image: "/maharashtra-fort.webp",
    github: "https://github.com/Rushijadhav1/Heritage_website",
  },
  {
    slug: "smart-library-management-system",
    title: "Smart Library Management System",
    problem: "Managing book catalogues, borrow periods, overdue returns and member records manually leads to inventory errors and delayed fine tracking.",
    tech: ["Python", "Flask", "MySQL", "HTML5", "CSS3", "JavaScript", "Werkzeug"],
    features: [
      "Admin dashboard tracking total books, issued copies, returns, overdue items and registered users.",
      "Book CRUD with pagination plus instant search across title, author, ISBN and category.",
      "Automated book issue/return workflows with overdue fine calculation and activity logs.",
      "Session-based Admin and User portals with PBKDF2 password hashing via Werkzeug.",
    ],
    challenge: "Keeping role-separated Admin and User portals synchronized with accurate overdue fine calculations and MySQL transactions.",
    mark: "FLASK / MYSQL",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80",
    github: "https://github.com/Rushijadhav1/Smart_Library_Management_System",
  },
];

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "D.Y. Patil Agricultural and Technical University",
    year: "Jul 2024 – Aug 2026",
    location: "Talsande, Kolhapur",
    detail: "CGPA: 8.2",
  },
  {
    degree: "B.Sc. Computer Science",
    school: "The New College",
    year: "Jun 2022 – May 2024",
    location: "Kolhapur",
    detail: "CGPA: 7.7",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "D.K.A.S. College",
    year: "Jun 2020 – Mar 2022",
    location: "Ichalkaranji",
    detail: "",
  },
];

const EXPERIENCE = [
  {
    role: "React.js Intern",
    company: "Vighnarajendra Software",
    year: "Aug 2026 – Nov 2026",
    highlights: [
      "Built responsive interfaces with React.js, Next.js, TypeScript, Tailwind CSS and shadcn/ui, shared across ERP, e-commerce and storefront products.",
      "Connected application workflows to Convex and Better Auth, with Git and GitHub for version control.",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Convex", "Better Auth", "Git", "GitHub"],
  },
  {
    role: "Junior Software Developer Intern",
    company: "Starsoftech Pvt. Ltd.",
    year: "Sep 2025 – Aug 2026",
    highlights: [
      "Built responsive web features with HTML, CSS, JavaScript and React.js.",
      "Created reusable UI components and integrated REST APIs backed by MySQL, reducing repeated frontend work.",
      "Debugged and tested features to improve reliability and the overall user experience.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React.js", "REST APIs", "MySQL"],
  },
];

const MARQUEE = [
  "SOFTWARE DEVELOPER",
  "REACT.JS",
  "NEXT.JS",
  "TYPESCRIPT",
  "JAVASCRIPT",
  "JAVA",
  "NODE.JS",
  "POSTGRESQL",
  "TAILWIND CSS",
  "FULL STACK DEVELOPMENT",
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({ title, accent, note }: {
  title: string;
  accent?: string;
  note: string;
}) {
  return (
    <Reveal>
      <div className="section-head">
        <div>
          <h2 className="section-title">{title}{accent && <> <em>{accent}</em></>}</h2>
        </div>
        <p className="section-note">{note}</p>
      </div>
    </Reveal>
  );
}

type RoutePath = "/" | "/work" | `/work/${string}` | "/about" | "/contact";

function getRoutePath(pathname = window.location.pathname): RoutePath {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized === "/work") return "/work";
  if (normalized.startsWith("/work/")) {
    const slug = normalized.slice("/work/".length);
    if (PROJECTS.some((project) => project.slug === slug)) return `/work/${slug}`;
    return "/work";
  }
  if (normalized === "/about") return "/about";
  if (normalized === "/contact") return "/contact";
  return "/";
}

const PRELOAD_URLS = [
  "/hero-portrait.webp",
  "/about-desk.webp",
  ...PROJECTS.map((project) => sizedImageUrl(project.image, 640)),
];

export default function Portfolio() {
  const [route, setRoute] = useState<RoutePath>(() => getRoutePath());
  const [showLoader, setShowLoader] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try {
      return !window.sessionStorage.getItem("portfolio_loaded");
    } catch {
      return true;
    }
  });
  const [heroReady, setHeroReady] = useState(() => !showLoader);
  const handleRevealStart = useCallback(() => setHeroReady(true), []);
  const handleLoaderComplete = useCallback(() => setShowLoader(false), []);
  const isHome = route === "/";
  const isWorkRoute = route === "/work" || route.startsWith("/work/");
  const activeProjectIndex = route.startsWith("/work/")
    ? PROJECTS.findIndex((project) => `/work/${project.slug}` === route)
    : -1;
  const activeProject = activeProjectIndex >= 0 ? PROJECTS[activeProjectIndex] : null;
  const pendingSection = useRef<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    if (activeProject) document.title = `${activeProject.title} — Work — Rushikesh Jadhav`;
    else if (route === "/work") document.title = "Work — Rushikesh Jadhav";
    else if (route === "/about") document.title = "About — Rushikesh Jadhav";
    else if (route === "/contact") document.title = "Contact — Rushikesh Jadhav";
    else document.title = "Rushikesh Jadhav — Full-Stack Developer";
  }, [activeProject, route]);

  useEffect(() => {
    const onPopState = () => {
      pendingSection.current = null;
      setRoute(getRoutePath());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!isHome) {
      resizeSmoothScroll();
      scrollToPosition(0, { immediate: true });
      return;
    }
    const target = pendingSection.current;
    pendingSection.current = null;
    if (!target || target === "home") {
      resizeSmoothScroll();
      scrollToPosition(0, { immediate: true });
      return;
    }
    const frame = requestAnimationFrame(() => {
      resizeSmoothScroll();
      scrollToElement(target.toLowerCase());
    });
    return () => cancelAnimationFrame(frame);
  }, [isHome, route]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigateRoute = (nextRoute: RoutePath) => {
    pendingSection.current = null;
    if (route !== nextRoute) {
      window.history.pushState({}, "", nextRoute);
      setRoute(nextRoute);
    } else {
      scrollToPosition(0);
    }
  };

  const openWork = () => navigateRoute("/work");
  const openWorkProject = (slug: string) => navigateRoute(`/work/${slug}`);
  const openContact = () => navigateRoute("/contact");

  const goTo = (id: string) => {
    const target = id.toLowerCase();
    if (target === "work") {
      navigateRoute("/work");
      return;
    }
    if (target === "about") {
      navigateRoute("/about");
      return;
    }
    if (target === "contact") {
      navigateRoute("/contact");
      return;
    }
    if (!isHome) {
      pendingSection.current = target;
      window.history.pushState({}, "", "/");
      setRoute("/");
      return;
    }
    if (target === "home") {
      scrollToPosition(0);
      return;
    }
    scrollToElement(target);
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const skipTarget = activeProject
    ? "#work-detail-title"
    : route === "/work"
      ? "#work-title"
      : route === "/about"
        ? "#about-title"
        : route === "/contact"
          ? "#contact-title"
          : "#about";
  const headerActiveId = isWorkRoute
    ? "work"
    : route === "/about"
      ? "about"
      : route === "/contact"
        ? "contact"
        : "home";

  return (
    <>
      {showLoader && (
        <PageLoader
          preloadUrls={PRELOAD_URLS}
          onRevealStart={handleRevealStart}
          onComplete={handleLoaderComplete}
        />
      )}
      <a className="skip-link" href={skipTarget}>Skip to content</a>

      <SiteHeader
        items={HEADER_LINKS}
        activeId={headerActiveId}
        scrolled={scrolled}
        theme={theme}
        onNavigate={goTo}
        onWork={openWork}
        onToggleTheme={toggleTheme}
      />
      {(!isHome || pastHero) && route !== "/contact" && <StatusCard />}

      {activeProject ? (
        <WorkDetailPage
          project={activeProject}
          nextProject={PROJECTS[(activeProjectIndex + 1) % PROJECTS.length]}
          onBack={openWork}
          onOpenProject={openWorkProject}
        />
      ) : route === "/work" ? (
        <WorkPage projects={PROJECTS} onOpenProject={openWorkProject} />
      ) : route === "/about" ? (
        <AboutPage
          email={EMAIL}
          projects={PROJECTS}
          skillGroupCount={SKILL_GROUPS.length}
          onWork={openWork}
          onContact={openContact}
        />
      ) : route === "/contact" ? (
        <ContactPage email={EMAIL} github={GITHUB} linkedin={LINKEDIN} phone="7758062651" />
      ) : (
        <main>
        <HeroBanner
          resume={RESUME}
          active={heroReady}
          onProjects={() => goTo("featured-projects")}
          onContact={openContact}
        />

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) =>
              MARQUEE.map((item) => <span key={`${copy}-${item}`}>{item} —</span>),
            )}
          </div>
        </div>

        <section className="section" id="about">
          <div className="wrap">
            <SectionHeading
              title="The person"
              accent="behind"
              note="Clean code, sharp design, and a healthy obsession with the details."
            />

            <div className="about-grid">
              <Reveal>
                <div className="about-copy">
                  <p>
                    Hey, I'm <strong>Rushikesh Jadhav</strong> — a full-stack developer based in Pimple Saudagar, Pune.
                    I build responsive web applications, enterprise platforms and e-commerce solutions with a sharp eye
                    for the interface.
                  </p>
                  <p>
                    I'm strongest in React.js, Next.js, TypeScript, Java and Node.js, with hands-on experience in
                    authentication, REST APIs and database integration. I'm currently deepening my work with Convex,
                    Better Auth and AI-assisted product features.
                  </p>
                  <p className="personal-line">When I'm not shipping code, I'm exploring new tools and helping other developers get started.</p>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <div className="info-list">
                    <div className="info-row"><span>Location</span><b>Pune, Maharashtra, India</b></div>
                    <div className="info-row"><span>Role</span><b>Software Developer</b></div>
                    <div className="info-row"><span>Email</span><b>{EMAIL}</b></div>
                    <div className="info-row"><span>Phone</span><b>7758062651</b></div>
                    <div className="info-row"><span>Languages</span><b>English, Hindi, Marathi</b></div>
                    <div className="info-row"><span>Preference</span><b>Open to work · Remote / Hybrid</b></div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section" id="tech-stack">
          <div className="wrap">
            <SectionHeading
              title="Tech"
              accent="stack"
              note="Grouped by discipline — only the tools I've actually used in shipped work."
            />

            <Reveal>
              <div className="skills-grid">
                {SKILL_GROUPS.map((group) => (
                  <div className="tech-card" key={group.title}>
                    <div className="tech-card-head">
                      <span className="tech-card-icon"><group.icon className="size-4" aria-hidden="true" /></span>
                      <h3>{group.title}</h3>
                    </div>
                    <div className="tech-list">
                      {group.items.map((item) => (
                        <Badge variant="outline" className="tech-item" key={item.name}>
                          <item.icon aria-hidden="true" />
                          {item.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <ProjectShowcase projects={PROJECTS} onWork={openWork} />

        <section className="section" id="experience">
          <div className="wrap">
            <SectionHeading
              title="Where I've"
              accent="worked"
              note="Internships where I shipped real product work, not just assignments."
            />

            <Reveal>
              {EXPERIENCE.map((item) => (
                <div className="timeline-item" key={item.role}>
                  <small>{item.year}</small>
                  <div className="timeline-main">
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                    <ul className="highlights">
                      {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    <div className="timeline-tech">
                      {item.tech.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="section" id="education">
          <div className="wrap">
            <SectionHeading
              title="Education"
              note="Academics that built the foundation for the work above."
            />

            <Reveal>
              {EDUCATION.map((item, index) => (
                <div className={`timeline-item ${index === 0 ? "education-lead" : ""}`} key={item.degree}>
                  <small>{item.year}</small>
                  <div className="timeline-main">
                    <h3>{item.degree}</h3>
                    <p>{item.school} <span className="edu-location">· {item.location}</span></p>
                    {item.detail && <p className="timeline-detail">{item.detail}</p>}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

      </main>
      )}

      <SiteFooter
        items={NAV_LINKS}
        email={EMAIL}
        github={GITHUB}
        linkedin={LINKEDIN}
        phone="7758062651"
        onNavigate={goTo}
      />
    </>
  );
}
