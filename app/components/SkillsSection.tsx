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
import { useLanguage } from "../i18n/LanguageProvider";
import type { Dictionary } from "../i18n/LanguageProvider";

type SkillIcon =
  | { kind: "brand"; component: IconType }
  | { kind: "lucide"; component: LucideIcon };

const SKILL_ICONS: readonly SkillIcon[] = [
  { kind: "brand", component: SiCisco },
  { kind: "lucide", component: Network },
  { kind: "lucide", component: Cable },
  { kind: "lucide", component: Route },
  { kind: "lucide", component: Workflow },
  { kind: "lucide", component: ShieldCheck },
  { kind: "brand", component: SiLinux },
  { kind: "brand", component: SiWireshark },
  { kind: "lucide", component: ScanSearch },
  { kind: "lucide", component: Shield },
  { kind: "brand", component: SiPython },
  { kind: "brand", component: SiOpenjdk },
  { kind: "brand", component: SiJavascript },
  { kind: "brand", component: SiTypescript },
  { kind: "lucide", component: Database },
  { kind: "brand", component: SiHtml5 },
  { kind: "brand", component: SiCss },
  { kind: "brand", component: SiTailwindcss },
  { kind: "brand", component: SiReact },
  { kind: "brand", component: SiNodedotjs },
  { kind: "brand", component: SiExpress },
  { kind: "brand", component: SiSpringboot },
  { kind: "brand", component: SiMysql },
  { kind: "brand", component: SiGit },
  { kind: "brand", component: SiGithub },
  { kind: "brand", component: VscVscode },
  { kind: "brand", component: SiCisco },
];

const CATEGORY_IDS = [
  "networking",
  "cybersecurity",
  "programming",
  "web",
  "databases",
  "tools",
] as const;
type SkillCategory = keyof Dictionary["skills"]["categories"];

export default function SkillsSection() {
  const { dictionary } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("all");
  const [displayedCategory, setDisplayedCategory] = useState<SkillCategory>("all");
  const [gridVisible, setGridVisible] = useState(true);
  const filterTimeout = useRef<number | null>(null);

  useEffect(() => () => {
    if (filterTimeout.current !== null) window.clearTimeout(filterTimeout.current);
  }, []);

  const selectCategory = (category: SkillCategory) => {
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

  const visibleSkills = dictionary.skills.items
    .map((skill, index) => ({ skill, index }))
    .filter(({ skill }) =>
      displayedCategory === "all" || skill.category === displayedCategory,
    );

  return (
    <section
      id="skills"
      className={SECTION_WRAPPER_CLASS}
    >
      <SectionHeader
        title={dictionary.skills.title}
        subtitle={dictionary.skills.subtitle}
      />

      <div role="group" aria-label={dictionary.skills.filterLabel} className="flex flex-wrap justify-center gap-2">
        <FilterButton active={activeCategory === "all"} onClick={() => selectCategory("all")}>
          {dictionary.skills.categories.all}
        </FilterButton>
        {CATEGORY_IDS.map(category => (
          <FilterButton
            key={category}
            active={activeCategory === category}
            onClick={() => selectCategory(category)}
          >
            {dictionary.skills.categories[category]}
          </FilterButton>
        ))}
      </div>

      <div
        aria-live="polite"
        className={`mt-6 grid grid-cols-2 gap-4 transition-opacity duration-200 motion-reduce:transition-none md:grid-cols-4 xl:grid-cols-7 ${
          gridVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {visibleSkills.map(({ skill, index }) => (
          <article
            key={`${skill.category}-${index}`}
            data-revealed={displayedCategory === "all" ? undefined : ""}
            className="surface-card flex min-h-40 flex-col items-center justify-center p-4 text-center"
          >
            <div className="mb-4 flex h-12 items-center justify-center">
              <SkillIconView icon={SKILL_ICONS[index]} />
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
