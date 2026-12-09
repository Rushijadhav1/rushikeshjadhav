import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, Moon, Sun, X, type LucideIcon } from "lucide-react";
import { setScrollLocked } from "@/lib/smooth-scroll";

const LOGO_APPROX_X = [0.35, 1.05, 1.75, 2.45, 2.95, 3.45, 4.15, 4.85, 5.55, 6.2];
const LOGO_GLYPHS = "RUSHIKESH®".split("").map((char, index, list) => {
  const angle = (index / list.length) * Math.PI * 2 - Math.PI / 2;
  const tx = 0.85 + 0.68 * Math.cos(angle) - LOGO_APPROX_X[index];
  const ty = 0.04 + 0.54 * Math.sin(angle);
  const tilt = Math.round((angle * 180) / Math.PI + 90);
  const rot = (index % 2 === 0 ? -360 : 360) + tilt;
  return {
    char,
    isMark: char === "®",
    style: {
      "--tx": `${tx.toFixed(2)}em`,
      "--ty": `${ty.toFixed(2)}em`,
      "--rot": `${rot}deg`,
      "--delay": `${index * 20}ms`,
    } as CSSProperties,
  };
});

function HeaderLogo({ onClick }: { onClick: () => void }) {
  const [inline, setInline] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hovered, setHovered] = useState(false);
  const mountedRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      const frame = requestAnimationFrame(() => setInline(true));
      return () => cancelAnimationFrame(frame);
    }

    if (hovered) {
      const frame = requestAnimationFrame(() => setInline(true));
      return () => cancelAnimationFrame(frame);
    }

    const waitMs = inline ? 3000 : 11000;
    const timer = window.setTimeout(() => setInline((prev) => !prev), waitMs);
    return () => window.clearTimeout(timer);
  }, [inline, hovered]);

  return (
    <button
      className={`header-logo ${inline ? "is-inline" : "is-circled"}`}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label="Rushikesh, back to top"
    >
      {LOGO_GLYPHS.map((glyph, index) => (
        <span
          key={`${glyph.char}-${index}`}
          className={`logo-glyph ${glyph.isMark ? "logo-mark" : ""}`}
          style={glyph.style}
          aria-hidden="true"
        >
          {glyph.char}
        </span>
      ))}
    </button>
  );
}

type HeaderItem = { label: string; id: string; icon: LucideIcon };

type SiteHeaderProps = {
  items: HeaderItem[];
  activeId: string;
  scrolled: boolean;
  theme: "dark" | "light";
  onNavigate: (id: string) => void;
  onWork: () => void;
  onToggleTheme: () => void;
};

export function SiteHeader({ items, activeId, scrolled, theme, onNavigate, onWork, onToggleTheme }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [clickedId, setClickedId] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      const timer = window.setTimeout(() => {
        setHoveredId(null);
        setClickedId(null);
      }, 600);
      return () => window.clearTimeout(timer);
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    setScrollLocked(true);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
    };
  }, [open]);

  const navigate = (id: string) => {
    setClickedId(id);
    setOpen(false);
    if (activeId === id) return;
    if (id === "work") onWork();
    else onNavigate(id);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
        <div className="wrap header-inner">
          <HeaderLogo onClick={() => navigate("home")} />

          <div className="header-actions">
            <a
              className="header-cta text-swap"
              href="/contact"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                event.preventDefault();
                navigate("contact");
              }}
              aria-label="Let's talk"
            >
              <span className="text-swap-sizer" aria-hidden="true">Let's talk ↗</span>
              <span className="text-swap-front" aria-hidden="true">Let's talk ↗</span>
              <span className="text-swap-back" aria-hidden="true">Say hello ↗</span>
            </a>

            <button
              className="icon-control theme-control"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </button>

            <button
              ref={toggleRef}
              className="icon-control menu-toggle"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={`menu-overlay ${open ? "open" : ""}`} aria-hidden={!open} data-lenis-prevent>
        <nav className="menu-list" aria-label="Main navigation">
          {items.map((item) => {
            const isActive = activeId === item.id || clickedId === item.id;
            const isHighlighted = isActive || hoveredId === item.id;
            return (
              <div key={item.id} className={`menu-row-wrap ${isActive ? "slid" : ""}`}>
                <button
                  type="button"
                  className={`menu-row ${isHighlighted ? "highlighted" : ""} ${isActive ? "slid" : ""}`}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                  onClick={() => navigate(item.id)}
                  tabIndex={open ? 0 : -1}
                >
                  <span className="menu-row-bg" aria-hidden="true" />
                  <span className="menu-row-label">
                    <span className="menu-row-sizer" aria-hidden="true">{item.label}</span>
                    <span className="menu-row-text">{item.label}</span>
                  </span>
                  <item.icon className="menu-row-icon" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </nav>
      </div>
    </>
  );
}

export function StatusCard() {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.04 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`status-card ${footerVisible ? "status-card-hidden" : ""}`}
      aria-label="Availability status"
      aria-hidden={footerVisible}
    >
      <span className="dot" aria-hidden="true" />
      <span className="status-card-main">Available for opportunities</span>
    </div>
  );
}
