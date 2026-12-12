"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cable,
  Database,
  Network,
  Route,
  ScanSearch,
  Shield,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  SiCisco,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiWireshark,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import type { IconType } from "react-icons";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./SectionHeader";

type SkillIcon =
  | { kind: "brand"; component: IconType }
  | { kind: "lucide"; component: LucideIcon };

type Skill = {
  name: string;
  subtitle: string;
  category: string;
  icon: SkillIcon;
};

const SKILL_ITEMS: Skill[] = [
  { name: "Cisco Networking", subtitle: "Network Infrastructure", category: "Networking", icon: { kind: "brand", component: SiCisco } },
  { name: "TCP/IP", subtitle: "Internet Protocols", category: "Networking", icon: { kind: "lucide", component: Network } },
  { name: "VLAN", subtitle: "Network Segmentation", category: "Networking", icon: { kind: "lucide", component: Cable } },
  { name: "Routing", subtitle: "Path Selection", category: "Networking", icon: { kind: "lucide", component: Route } },
  { name: "Switching", subtitle: "LAN Connectivity", category: "Networking", icon: { kind: "lucide", component: Workflow } },
  { name: "Network Security", subtitle: "Network Defense", category: "Cybersecurity", icon: { kind: "lucide", component: ShieldCheck } },
  { name: "Linux", subtitle: "Operating System", category: "Cybersecurity", icon: { kind: "brand", component: SiLinux } },
  { name: "Wireshark", subtitle: "Packet Analysis", category: "Cybersecurity", icon: { kind: "brand", component: SiWireshark } },
  { name: "Nmap", subtitle: "Network Scanning", category: "Cybersecurity", icon: { kind: "lucide", component: ScanSearch } },
  { name: "Security Fundamentals", subtitle: "Core Concepts", category: "Cybersecurity", icon: { kind: "lucide", component: Shield } },
  { name: "Python", subtitle: "Programming Language", category: "Programming", icon: { kind: "brand", component: SiPython } },
  { name: "Java", subtitle: "Programming Language", category: "Programming", icon: { kind: "brand", component: SiOpenjdk } },
  { name: "JavaScript", subtitle: "Programming Language", category: "Programming", icon: { kind: "brand", component: SiJavascript } },
  { name: "TypeScript", subtitle: "Typed JavaScript", category: "Programming", icon: { kind: "brand", component: SiTypescript } },
  { name: "SQL", subtitle: "Query Language", category: "Programming", icon: { kind: "lucide", component: Database } },
  { name: "HTML", subtitle: "Markup", category: "Web & Frameworks", icon: { kind: "brand", component: SiHtml5 } },
  { name: "CSS", subtitle: "Styling", category: "Web & Frameworks", icon: { kind: "brand", component: SiCss } },
  { name: "Tailwind CSS", subtitle: "CSS Framework", category: "Web & Frameworks", icon: { kind: "brand", component: SiTailwindcss } },
  { name: "React", subtitle: "UI Library", category: "Web & Frameworks", icon: { kind: "brand", component: SiReact } },
  { name: "Node.js", subtitle: "JavaScript Runtime", category: "Web & Frameworks", icon: { kind: "brand", component: SiNodedotjs } },
  { name: "Express.js", subtitle: "Web Framework", category: "Web & Frameworks", icon: { kind: "brand", component: SiExpress } },
  { name: "Spring Boot", subtitle: "Java Framework", category: "Web & Frameworks", icon: { kind: "brand", component: SiSpringboot } },
  { name: "MySQL", subtitle: "Relational Database", category: "Databases", icon: { kind: "brand", component: SiMysql } },
  { name: "Git", subtitle: "Version Control", category: "Tools", icon: { kind: "brand", component: SiGit } },
  { name: "GitHub", subtitle: "Code Hosting", category: "Tools", icon: { kind: "brand", component: SiGithub } },
  { name: "VS Code", subtitle: "Code Editor", category: "Tools", icon: { kind: "brand", component: VscVscode } },
  { name: "Cisco Packet Tracer", subtitle: "Network Simulator", category: "Tools", icon: { kind: "brand", component: SiCisco } },
];

export default function SkillsSection({ categories }: { categories: readonly string[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [displayedCategory, setDisplayedCategory] = useState("All");
  const [gridVisible, setGridVisible] = useState(true);
  const filterTimeout = useRef<number | null>(null);

  useEffect(() => () => {
    if (filterTimeout.current !== null) window.clearTimeout(filterTimeout.current);
  }, []);

  const selectCategory = (category: string) => {
    if (category === activeCategory) return;

    setActiveCategory(category);
    setGridVisible(false);
    if (filterTimeout.current !== null) window.clearTimeout(filterTimeout.current);

    filterTimeout.current = window.setTimeout(() => {
      setDisplayedCategory(category);
      setGridVisible(true);
      filterTimeout.current = null;
    }, 120);
  };

  const visibleSkills = displayedCategory === "All"
    ? SKILL_ITEMS
    : SKILL_ITEMS.filter(skill => skill.category === displayedCategory);

  return (
    <section
      id="skills"
      className={SECTION_WRAPPER_CLASS}
    >
      <SectionHeader
        title="Technical Skills"
        subtitle="Skills and areas I am currently learning and practicing."
      />

      <div role="group" aria-label="Filter skills by category" className="flex flex-wrap justify-center gap-2">
        <FilterButton active={activeCategory === "All"} onClick={() => selectCategory("All")}>
          All
        </FilterButton>
        {categories.map(category => (
          <FilterButton
            key={category}
            active={activeCategory === category}
            onClick={() => selectCategory(category)}
          >
            {category}
          </FilterButton>
        ))}
      </div>

      <div
        aria-live="polite"
        className={`mt-6 grid grid-cols-2 gap-4 transition-opacity duration-200 motion-reduce:transition-none md:grid-cols-4 xl:grid-cols-7 ${
          gridVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {visibleSkills.map(skill => (
          <article
            key={skill.name}
            data-revealed={displayedCategory === "All" ? undefined : ""}
            className="surface-card flex min-h-40 flex-col items-center justify-center p-4 text-center"
          >
            <div className="mb-4 flex h-12 items-center justify-center">
              <SkillIconView icon={skill.icon} />
            </div>
            <h3 className="flex min-h-10 items-center justify-center text-sm font-medium leading-tight">
              {skill.name}
            </h3>
            <p className="mt-1 text-xs leading-tight text-muted">{skill.subtitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`skill-filter-button ${active ? "button-primary" : "button-secondary"}`}
    >
      {children}
    </button>
  );
}

function SkillIconView({ icon }: { icon: SkillIcon }) {
  if (icon.kind === "brand") {
    const BrandIcon = icon.component;
    return <BrandIcon aria-hidden="true" className="skill-icon h-10 w-10" />;
  }

  const LucideSkillIcon = icon.component;
  return <LucideSkillIcon aria-hidden="true" className="skill-icon h-10 w-10" strokeWidth={1.7} />;
}
