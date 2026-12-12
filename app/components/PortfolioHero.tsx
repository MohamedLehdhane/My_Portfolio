"use client";

import { useEffect, useState } from "react";

const roles = ["Network Security", "SOC Operations", "Blue Team", "Cloud Security"];

const navigationItems = [
  { id: "philosophy", label: "ABOUT" },
  { id: "education", label: "EDUCATION" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "work", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "certifications", label: "CERTIFICATIONS" },
  { id: "interests", label: "INTERESTS" },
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
  basePath,
}: {
  links: HeroLinks;
  projectCount: number;
  skillAreaCount: number;
  basePath: string;
}) {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [typedRole, setTypedRole] = useState(roles[0]);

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
    let animationFrame: number | undefined;

    const updateMotionPreference = () => {
      setPrefersReducedMotion(reducedMotionQuery.matches);
      if (reducedMotionQuery.matches) {
        setIsLoaded(true);
      } else {
        animationFrame = window.requestAnimationFrame(() => setIsLoaded(true));
      }
    };

    updateMotionPreference();
    reducedMotionQuery.addEventListener("change", updateMotionPreference);
    return () => {
      reducedMotionQuery.removeEventListener("change", updateMotionPreference);
      if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame);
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

  const navLinkClass = (sectionId: string) =>
    `rounded-full border px-2 py-1.5 text-[9px] font-bold tracking-wide transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 ${
      activeSection === sectionId
        ? "border-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-[#050510] shadow-[0_0_18px_rgba(34,211,238,0.2)]"
        : "border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 hover:border-cyan-300/40 hover:text-cyan-50"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav aria-label="Main navigation" className="fixed inset-x-0 top-3 z-50 px-4 sm:top-5 sm:px-8">
        <div className="relative mx-auto flex max-w-[1600px] items-center justify-between">
          <a href="#top" className="flex w-24 flex-col items-center gap-1 text-center" onClick={closeMenu}>
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-300/40 bg-[#07101e]/80 text-sm font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 to-fuchsia-400 shadow-[0_0_22px_rgba(34,211,238,0.15)]">
              ML
            </span>
            <span className="whitespace-nowrap text-[8px] font-bold tracking-[0.16em] text-cyan-50/75">
              MOHAMED LEHDHANE
            </span>
          </a>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-cyan-100/10 bg-[#080b14]/80 px-2 py-2 shadow-[0_10px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:flex">
            {navigationItems.map(item => (
              <a key={item.id} href={`#${item.id}`} className={navLinkClass(item.id)}>
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full border border-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-2 text-[10px] font-bold tracking-wide text-[#050510] shadow-[0_0_18px_rgba(34,211,238,0.2)] transition-all hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 lg:inline-flex"
          >
            LET&apos;S CONNECT
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(open => !open)}
            className={`grid h-11 w-11 place-items-center rounded-full border backdrop-blur-lg transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 lg:hidden ${
              menuOpen
                ? "border-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-[#050510]"
                : "border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 hover:border-cyan-300/40 hover:text-cyan-50"
            }`}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          {menuOpen && (
            <div
              id="mobile-navigation"
              className="absolute right-0 top-[calc(100%+0.75rem)] flex w-64 flex-col gap-3 rounded-2xl border border-cyan-100/10 bg-[#080b14]/95 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:hidden"
            >
              {navigationItems.map(item => (
                <a key={item.id} href={`#${item.id}`} className={navLinkClass(item.id)} onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-1 rounded-full border border-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-2 text-center text-[10px] font-bold tracking-wide text-[#050510] shadow-[0_0_18px_rgba(34,211,238,0.2)] transition-all hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
              >
                LET&apos;S CONNECT
              </a>
            </div>
          )}
        </div>
      </nav>

      <section id="top" className="relative isolate min-h-[90svh] overflow-hidden bg-[#050510]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 52% 45%, rgba(34,211,238,0.15), transparent 34%), radial-gradient(ellipse at 78% 68%, rgba(217,70,239,0.12), transparent 35%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #1a1a2e 1px, transparent 1px), linear-gradient(to bottom, #1a1a2e 1px, transparent 1px)",
            backgroundSize: "4rem 4rem",
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 45%, #000 55%, transparent 100%)",
          }}
        />

        <div
          className={`relative mx-auto grid min-h-[90svh] w-full max-w-[1600px] grid-cols-1 items-center gap-8 px-6 pb-12 pt-24 transition-opacity duration-700 motion-reduce:transition-none sm:px-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-16 lg:px-16 lg:pb-20 lg:pt-28 ${
            prefersReducedMotion || isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative z-10 order-1 max-w-3xl">
            <div className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-cyan-200/80">
              <span>HELLO, I AM</span>
              <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-cyan-300 to-fuchsia-400" />
            </div>

            <h1 className="flex flex-col text-[clamp(2.25rem,3.8vw,3.75rem)] font-black uppercase leading-[0.9] tracking-[-0.07em]">
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-100 to-fuchsia-400 bg-clip-text text-transparent">
                MOHAMED
              </span>
              <span className="mt-2 text-white">LEHDHANE</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm font-semibold leading-relaxed text-cyan-50/90">
              Cybersecurity &amp; Digital Trust Engineering Student <span className="text-fuchsia-300">|</span> ENSAJ
            </p>

            <div className="mt-4 flex min-h-7 items-center gap-3 text-sm font-bold text-cyan-200 sm:text-base">
              <span className="text-[9px] uppercase tracking-[0.2em] text-cyan-600">Focus</span>
              <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
                {typedRole}
              </span>
              <span aria-hidden="true" className={`h-5 w-px bg-cyan-300 ${prefersReducedMotion ? "" : "animate-pulse motion-reduce:animate-none"}`} />
            </div>

            <p className="mt-4 max-w-xl text-xs leading-relaxed text-cyan-100/65 sm:text-sm">
              Passionate about network security, cyber defense, and building secure digital environments.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`${basePath}/Mohamed_LEHDHANE_CV%20FINAL.pdf`}
                download="Mohamed_LEHDHANE_CV_FINAL.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-2 text-[10px] font-bold tracking-wide text-[#050510] shadow-[0_0_18px_rgba(34,211,238,0.2)] transition-all hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
              >
                <DownloadIcon />
                Download CV (PDF)
              </a>

              <SocialIconLink href={links.linkedin} label="LinkedIn" icon="linkedin" />
              <SocialIconLink href={links.github} label="GitHub" icon="github" />
              <SocialIconLink href={`mailto:${links.email}`} label="Email" icon="email" />
            </div>
          </div>

          <aside className="relative z-10 order-2 max-w-xl border-l border-fuchsia-400/40 py-2 pl-6 sm:pl-8 lg:ml-auto lg:max-w-sm">
            <span aria-hidden="true" className="mb-3 block text-5xl leading-none text-cyan-400/70">&ldquo;</span>
            <blockquote className="text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
              Good security is invisible. Great security is{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
                built in from the start.
              </span>
            </blockquote>
            <span aria-hidden="true" className="mt-5 block h-px w-10 bg-gradient-to-r from-cyan-300 to-fuchsia-400" />

            <div className="mt-8 grid grid-cols-3 gap-3">
              <Stat value={String(projectCount)} label="PROJECTS" />
              <Stat value={String(skillAreaCount)} label="SKILL AREAS" />
              <Stat value="∞" label="ALWAYS LEARNING" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="min-w-0 border-r border-cyan-100/10 pr-2 last:border-r-0">
      <p className="text-xl font-black text-white sm:text-2xl">{value}</p>
      <p className="mt-1 text-[8px] font-bold leading-tight tracking-[0.14em] text-cyan-100/45 sm:text-[9px]">
        {label}
      </p>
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
      className="grid h-10 w-10 place-items-center rounded-full border border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 transition-all hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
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
