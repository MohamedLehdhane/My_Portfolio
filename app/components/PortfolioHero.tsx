"use client";

import { useEffect, useRef, useState } from "react";
import Container from "./Container";

const roles = ["Network Security", "SOC Operations", "Blue Team", "Cloud Security"];

const navigationItems = [
  { id: "philosophy", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "interests", label: "Interests" },
] as const;

type HeroLinks = {
  github: string;
  linkedin: string;
  email: string;
};

export default function PortfolioHero({
  links,
  projectCount,
  skillAreaCount,
}: {
  links: HeroLinks;
  projectCount: number;
  skillAreaCount: number;
}) {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [typedRole, setTypedRole] = useState(roles[0]);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrame = 0;
    const updateActiveSection = () => {
      animationFrame = 0;
      const navBottom = document
        .querySelector('nav[aria-label="Main navigation"]')
        ?.getBoundingClientRect().bottom ?? 0;
      const activationLine = window.scrollY + navBottom + 16;
      const sections = navigationItems
        .map(({ id }) => {
          const element = document.getElementById(id);
          if (!element) return null;
          return {
            id,
            top: window.scrollY + element.getBoundingClientRect().top,
          };
        })
        .filter(
          (section): section is { id: typeof navigationItems[number]["id"]; top: number } =>
            section !== null,
        )
        .sort((first, second) => first.top - second.top);
      const activeSection = sections.filter(section => section.top <= activationLine).pop();

      setActiveSection(activeSection?.id ?? "");
    };
    const scheduleUpdate = () => {
      if (animationFrame === 0) animationFrame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      if (animationFrame !== 0) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionPreference = () => {
      setPrefersReducedMotion(reducedMotionQuery.matches);
    };

    updateMotionPreference();
    reducedMotionQuery.addEventListener("change", updateMotionPreference);
    return () => {
      reducedMotionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedRole(roles[0]);
      return;
    }

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeout: number;

    const typeNextCharacter = () => {
      const role = roles[roleIndex];
      characterIndex += deleting ? -1 : 1;
      setTypedRole(role.slice(0, characterIndex));

      let delay = deleting ? 55 : 95;
      if (!deleting && characterIndex === role.length) {
        deleting = true;
        delay = 1400;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
      }

      timeout = window.setTimeout(typeNextCharacter, delay);
    };

    timeout = window.setTimeout(typeNextCharacter, 250);
    return () => window.clearTimeout(timeout);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !menuRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia(
      "(min-width: 640px) and (hover: hover) and (pointer: fine)",
    );
    const closeOnDesktop = () => {
      if (desktopQuery.matches) setMenuOpen(false);
    };

    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    const nav = desktopNavRef.current;
    if (!nav) return;

    const updateIndicator = () => {
      if (nav.getClientRects().length === 0) return;

      const activeLink = nav.querySelector<HTMLAnchorElement>(
        ".nav-link-active",
      );
      if (!activeLink) {
        nav.style.setProperty("--nav-underline-width", "0px");
        return;
      }

      const navBounds = nav.getBoundingClientRect();
      const linkBounds = activeLink.getBoundingClientRect();
      const linkStyle = window.getComputedStyle(activeLink);
      const paddingLeft = Number.parseFloat(linkStyle.paddingLeft);
      const paddingRight = Number.parseFloat(linkStyle.paddingRight);

      nav.style.setProperty(
        "--nav-underline-x",
        `${linkBounds.left - navBounds.left + paddingLeft}px`,
      );
      nav.style.setProperty(
        "--nav-underline-width",
        `${linkBounds.width - paddingLeft - paddingRight}px`,
      );
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeSection]);

  const navLinkClass = (sectionId: string) =>
    `nav-link ${activeSection === sectionId ? "nav-link-active" : ""}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav aria-label="Main navigation" className="navbar">
        <Container className="navbar-container relative flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              ML
            </span>
            <span className="brand-name whitespace-nowrap">
              Mohamed Lehdhane
            </span>
          </a>

          <div ref={desktopNavRef} className="desktop-nav nav-panel items-center">
            {navigationItems.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={navLinkClass(item.id)}
                aria-current={activeSection === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
            <span className="nav-underline" aria-hidden="true" />
          </div>

          <a href="#contact" className="button-primary nav-cta">
            Let&apos;s Connect
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(open => !open)}
            className="icon-button menu-toggle"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          <div
            ref={menuRef}
            id="mobile-navigation"
            aria-hidden={!menuOpen}
            inert={!menuOpen}
            className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
          >
            {navigationItems.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={navLinkClass(item.id)}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={closeMenu} className="button-primary nav-cta">
              Let&apos;s Connect
              </a>
          </div>
        </Container>
      </nav>

      <section id="top" className="hero-section">
        <Container
          className="hero-content grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-16"
        >
          <div className="order-1 max-w-3xl">
            <p className="mono-label hero-sequence hero-sequence-1 mb-5">
              Hello, I&apos;m
            </p>

            <h1 className="hero-title hero-sequence hero-sequence-2">
              <span className="block">Mohamed</span>
              <span className="mt-2 block">Lehdhane</span>
            </h1>

            <p className="hero-sequence hero-sequence-3 mt-5 max-w-xl text-base font-medium leading-relaxed sm:text-lg">
              Cybersecurity &amp; Digital Trust Engineering Student <span className="text-muted">|</span> ENSAJ
            </p>

            <div className="hero-sequence hero-sequence-4 mt-4 flex min-h-7 items-center gap-3 text-sm font-medium sm:text-base">
              <span className="mono-label">Focus</span>
              <span>{typedRole}</span>
              <span aria-hidden="true" className="h-5 w-px bg-[var(--text-secondary)]" />
            </div>

            <p className="hero-copy hero-sequence hero-sequence-5 mt-4">
              Passionate about network security, cyber defense, and building secure digital environments.
            </p>

            <div className="hero-sequence-actions mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/Mohamed_LEHDHANE_CV%20FINAL.pdf"
                download="Mohamed_LEHDHANE_CV_FINAL.pdf"
                className="button-primary gap-2"
              >
                <DownloadIcon />
                Download CV (PDF)
              </a>

              <SocialIconLink href={links.linkedin} label="LinkedIn" icon="linkedin" />
              <SocialIconLink href={links.github} label="GitHub" icon="github" />
              <SocialIconLink href={`mailto:${links.email}`} label="Email" icon="email" />
            </div>
          </div>

          <aside className="quote-block order-2 lg:ml-auto">
            <blockquote className="quote-text">
              Good security is invisible. Great security is{" "}
              built in from the start.
            </blockquote>

            <div className="mt-7 grid grid-cols-3 gap-3">
              <Stat value={String(projectCount)} label="PROJECTS" />
              <Stat value={String(skillAreaCount)} label="SKILL AREAS" />
              <Stat value="∞" label="ALWAYS LEARNING" />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="min-w-0 border-r border-[var(--border)] pr-2 last:border-r-0">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

function SocialIconLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: "linkedin" | "github" | "email";
}) {
  return (
    <a
      href={href}
      target={icon === "email" ? undefined : "_blank"}
      rel={icon === "email" ? undefined : "noopener noreferrer"}
      aria-label={label}
      className="icon-button hero-social-link"
    >
      {icon === "linkedin" ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M5.2 3.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM3.7 8.5h3v11h-3v-11Zm5 0h2.9V10h.1c.4-.8 1.4-1.8 3-1.8 3.2 0 3.8 2.1 3.8 4.8v6.5h-3v-5.8c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3v5.9h-3v-11Z" />
        </svg>
      ) : icon === "github" ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8 2.5 4.1 1.8.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.5 10.5 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.2-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .4.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      )}
    </a>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M5 17v3h14v-3" />
    </svg>
  );
}
