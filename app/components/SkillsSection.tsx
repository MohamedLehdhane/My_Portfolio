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

type SkillIcon =
  | { kind: "brand"; component: IconType; color: string }
  | { kind: "lucide"; component: LucideIcon };

type Skill = {
  name: string;
  subtitle: string;
  category: string;
  icon: SkillIcon;
};

const SKILL_ITEMS: Skill[] = [
  { name: "Cisco Networking", subtitle: "Network Infrastructure", category: "Networking", icon: { kind: "brand", component: SiCisco, color: "#00BCEB" } },
  { name: "TCP/IP", subtitle: "Internet Protocols", category: "Networking", icon: { kind: "lucide", component: Network } },
  { name: "VLAN", subtitle: "Network Segmentation", category: "Networking", icon: { kind: "lucide", component: Cable } },
  { name: "Routing", subtitle: "Path Selection", category: "Networking", icon: { kind: "lucide", component: Route } },
  { name: "Switching", subtitle: "LAN Connectivity", category: "Networking", icon: { kind: "lucide", component: Workflow } },
  { name: "Network Security", subtitle: "Network Defense", category: "Cybersecurity", icon: { kind: "lucide", component: ShieldCheck } },
  { name: "Linux", subtitle: "Operating System", category: "Cybersecurity", icon: { kind: "brand", component: SiLinux, color: "#FCC624" } },
  { name: "Wireshark", subtitle: "Packet Analysis", category: "Cybersecurity", icon: { kind: "brand", component: SiWireshark, color: "#1679A7" } },
  { name: "Nmap", subtitle: "Network Scanning", category: "Cybersecurity", icon: { kind: "lucide", component: ScanSearch } },
  { name: "Security Fundamentals", subtitle: "Core Concepts", category: "Cybersecurity", icon: { kind: "lucide", component: Shield } },
  { name: "Python", subtitle: "Programming Language", category: "Programming", icon: { kind: "brand", component: SiPython, color: "#FFD43B" } },
  { name: "Java", subtitle: "Programming Language", category: "Programming", icon: { kind: "brand", component: SiOpenjdk, color: "#F89820" } },
  { name: "JavaScript", subtitle: "Programming Language", category: "Programming", icon: { kind: "brand", component: SiJavascript, color: "#F7DF1E" } },
  { name: "TypeScript", subtitle: "Typed JavaScript", category: "Programming", icon: { kind: "brand", component: SiTypescript, color: "#3178C6" } },
  { name: "SQL", subtitle: "Query Language", category: "Programming", icon: { kind: "lucide", component: Database } },
  { name: "HTML", subtitle: "Markup", category: "Web & Frameworks", icon: { kind: "brand", component: SiHtml5, color: "#E34F26" } },
  { name: "CSS", subtitle: "Styling", category: "Web & Frameworks", icon: { kind: "brand", component: SiCss, color: "#1572B6" } },
  { name: "Tailwind CSS", subtitle: "CSS Framework", category: "Web & Frameworks", icon: { kind: "brand", component: SiTailwindcss, color: "#06B6D4" } },
  { name: "React", subtitle: "UI Library", category: "Web & Frameworks", icon: { kind: "brand", component: SiReact, color: "#61DAFB" } },
  { name: "Node.js", subtitle: "JavaScript Runtime", category: "Web & Frameworks", icon: { kind: "brand", component: SiNodedotjs, color: "#5FA04E" } },
  { name: "Express.js", subtitle: "Web Framework", category: "Web & Frameworks", icon: { kind: "brand", component: SiExpress, color: "#E5E7EB" } },
  { name: "Spring Boot", subtitle: "Java Framework", category: "Web & Frameworks", icon: { kind: "brand", component: SiSpringboot, color: "#6DB33F" } },
  { name: "MySQL", subtitle: "Relational Database", category: "Databases", icon: { kind: "brand", component: SiMysql, color: "#4479A1" } },
  { name: "Git", subtitle: "Version Control", category: "Tools", icon: { kind: "brand", component: SiGit, color: "#F05032" } },
  { name: "GitHub", subtitle: "Code Hosting", category: "Tools", icon: { kind: "brand", component: SiGithub, color: "#F0F6FC" } },
  { name: "VS Code", subtitle: "Code Editor", category: "Tools", icon: { kind: "brand", component: VscVscode, color: "#007ACC" } },
  { name: "Cisco Packet Tracer", subtitle: "Network Simulator", category: "Tools", icon: { kind: "brand", component: SiCisco, color: "#00BCEB" } },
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
      className="scroll-mt-16 space-y-8 border-t border-cyan-900/30 py-20 xl:relative xl:left-1/2 xl:w-[calc(100vw-3rem)] xl:max-w-[1240px] xl:-translate-x-1/2"
    >
      <header className="space-y-2 border-b border-cyan-900/30 pb-4">
        <h2 className="text-2xl font-bold tracking-widest text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]">
          {"// TECHNICAL_SKILLS"}
        </h2>
        <p className="text-xs font-mono text-cyan-700">
          Skills and areas I am currently learning and practicing.
        </p>
      </header>

      <div role="group" aria-label="Filter skills by category" className="flex flex-wrap justify-center gap-2">
        <FilterButton active={activeCategory === "All"} onClick={() => selectCategory("All")}>
          All
        </FilterButton>
        {categories.map((category, index) => (
          <FilterButton
            key={category}
            active={activeCategory === category}
            onClick={() => selectCategory(category)}
          >
            {String(index + 1).padStart(2, "0")} {category}
          </FilterButton>
        ))}
      </div>

      <div
        aria-live="polite"
        className={`grid grid-cols-2 gap-6 transition-opacity duration-200 motion-reduce:transition-none md:grid-cols-4 xl:grid-cols-7 ${
          gridVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {visibleSkills.map(skill => (
          <article
            key={skill.name}
            className="group flex min-h-40 flex-col items-center justify-center rounded-2xl border border-cyan-100/10 bg-[#080b14]/75 p-4 text-center shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:border-fuchsia-300/40 hover:shadow-[0_12px_34px_rgba(34,211,238,0.12),0_0_24px_rgba(232,121,249,0.08)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div className="mb-4 flex h-12 items-center justify-center transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <SkillIconView icon={skill.icon} />
            </div>
            <h3 className="flex min-h-10 items-center justify-center text-sm font-bold leading-tight text-cyan-50">
              {skill.name}
            </h3>
            <p className="mt-1 text-[10px] leading-tight text-slate-400">{skill.subtitle}</p>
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
      className={`rounded-full border px-4 py-2 text-[10px] font-bold tracking-wide transition-all duration-200 sm:text-xs ${
        active
          ? "border-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-[#050510] shadow-[0_0_18px_rgba(34,211,238,0.2)]"
          : "border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 hover:border-cyan-300/40 hover:text-cyan-50"
      }`}
    >
      {children}
    </button>
  );
}

function SkillIconView({ icon }: { icon: SkillIcon }) {
  if (icon.kind === "brand") {
    const BrandIcon = icon.component;
    return <BrandIcon aria-hidden="true" className="h-10 w-10" color={icon.color} />;
  }

  const LucideSkillIcon = icon.component;
  return <LucideSkillIcon aria-hidden="true" className="h-10 w-10 text-cyan-300" strokeWidth={1.7} />;
}
