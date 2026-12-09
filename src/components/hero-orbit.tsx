import { Atom, Braces, Coffee, Layers, Server, type LucideIcon } from "lucide-react";

const ORBIT_ITEMS: { label: string; icon: LucideIcon; position: string }[] = [
  { label: "React", icon: Atom, position: "top" },
  { label: "Next.js", icon: Layers, position: "right" },
  { label: "TypeScript", icon: Braces, position: "bottom" },
  { label: "Java", icon: Coffee, position: "left" },
  { label: "Spring Boot", icon: Server, position: "lower-right" },
];

export function HeroOrbit() {
  return (
    <div className="hero-orbit" role="img" aria-label="Orbit of React, Next.js, TypeScript, Java and Spring Boot">
      <div className="orbit-ring orbit-ring-outer" />
      <div className="orbit-ring orbit-ring-inner" />
      <div className="orbit-core">RJ</div>
      {ORBIT_ITEMS.map((item) => (
        <div className={`orbit-item orbit-${item.position}`} key={item.label}>
          <item.icon aria-hidden="true" />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
