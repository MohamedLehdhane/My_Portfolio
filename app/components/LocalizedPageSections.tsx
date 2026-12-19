"use client";

import { Cloud, Network, Radar, Shield, ShieldCheck } from "lucide-react";
import Container from "./Container";
import ProjectCard from "./ProjectCard";
import type { ProjectCardData } from "./ProjectCard";
import ShowMoreGrid from "./ShowMoreGrid";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./SectionHeader";
import { useLanguage } from "../i18n/LanguageProvider";

const INTEREST_ICONS = [Radar, ShieldCheck, Network, Shield, Cloud] as const;

type SocialLinks = {
  github: string;
  linkedin: string;
  email: string;
};

export function SkipLink() {
  const { dictionary } = useLanguage();

  return (
    <a className="skip-link" href="#main-content">
      {dictionary.skipLink}
    </a>
  );
}

export function ProjectsSection({
  projects,
}: {
  projects: readonly ProjectCardData[];
}) {
  const { dictionary } = useLanguage();

  return (
    <section id="projects" className={SECTION_WRAPPER_CLASS}>
      <SectionHeader
        title={dictionary.projects.title}
        subtitle={dictionary.projects.subtitle}
      />

      <ShowMoreGrid
        buttonLabel={dictionary.projects.showMoreButton}
        className="grid grid-cols-1 items-stretch gap-5 auto-rows-fr md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} startDelayMs={index * 350} />
        ))}
      </ShowMoreGrid>
    </section>
  );
}

export function InterestsSection() {
  const { dictionary } = useLanguage();

  return (
    <section id="interests" className={SECTION_WRAPPER_CLASS}>
      <SectionHeader
        title={dictionary.interests.title}
        subtitle={dictionary.interests.subtitle}
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {dictionary.interests.items.map((name, index) => {
          const Icon = INTEREST_ICONS[index];

          return (
            <article
              key={name}
              className="surface-card flex min-h-40 flex-col items-center justify-center p-5 text-center"
            >
              <div className="mb-4 flex h-12 items-center justify-center">
                <Icon aria-hidden="true" className="skill-icon h-10 w-10" strokeWidth={1.7} />
              </div>
              <h3 className="flex min-h-10 items-center justify-center text-sm font-medium leading-tight">
                {name}
              </h3>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function ContactSection({ links }: { links: SocialLinks }) {
  const { dictionary } = useLanguage();

  return (
    <section id="contact" className={SECTION_WRAPPER_CLASS}>
      <SectionHeader
        title={dictionary.contact.title}
        subtitle={dictionary.contact.subtitle}
      />
      <div className="flex flex-col items-start gap-5">
        <a href={`mailto:${links.email}`} className="button-primary">
          {dictionary.contact.email}
        </a>
        <div className="flex flex-wrap items-center gap-3">
          <SocialLink href={links.github} label="GitHub" />
          <SocialLink href={links.linkedin} label="LinkedIn" />
        </div>
      </div>
    </section>
  );
}

export function PortfolioFooter() {
  const { dictionary } = useLanguage();

  return (
    <footer className="border-t border-[var(--border)] py-7">
      <Container className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Mohamed Lehdhane</span>
        <a className="footer-back-link" href="#top">
          {dictionary.footer.backToTop}
        </a>
      </Container>
    </footer>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="button-secondary"
    >
      {label}
    </a>
  );
}
