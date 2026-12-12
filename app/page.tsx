import ProjectCard from "./components/ProjectCard";
import type { ProjectCardData } from "./components/ProjectCard";
import PortfolioHero from "./components/PortfolioHero";
import SkillsSection from "./components/SkillsSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import CertificationsSection from "./components/CertificationsSection";
import type { CertificationCardData } from "./components/CertificationsSection";
import AboutSection from "./components/AboutSection";
import { Cloud, Network, Radar, Shield, ShieldCheck } from "lucide-react";

const basePath = process.env.NODE_ENV === "production" ? "/gfbs3-portfolio-demo" : "";

// EDIT ME: replace these placeholders with your real links.
const LINKS = {
  github: "https://github.com/MohamedLehdhane",
  linkedin: "https://www.linkedin.com/in/mohamed-lehdhane-0438022b3",
  email: "medhamoud489@gmail.com",
};

const SKILLS = ["Networking", "Cybersecurity", "Programming", "Web & Frameworks", "Databases", "Tools"] as const;

const INTERESTS = [
  { name: "SOC Operations", icon: Radar },
  { name: "Blue Team", icon: ShieldCheck },
  { name: "Network Security", icon: Network },
  { name: "Cyber Defense", icon: Shield },
  { name: "Cloud Security", icon: Cloud },
];

const PROJECTS: readonly ProjectCardData[] = [
  {
    title: "SafeFlow HSE",
    description: "A health, safety and environment management platform to report incidents, assign interventions and track their resolution through a dashboard with real-time statistics and role-based access.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "JWT", "Socket.IO", "Chart.js", "Recharts", "Leaflet"],
    images: [
      "/projects/safeflow/dashbord.jpg",
      "/projects/safeflow/GestionIncidents.jpg",
      "/projects/safeflow/DetailIncident.jpg",
      "/projects/safeflow/CreerIncident.jpg",
      "/projects/safeflow/Notification.jpg",
      "/projects/safeflow/connexion.jpg",
    ],
    video: undefined,
    url: undefined,
    featured: true,
  },
  {
    title: "Client & Invoice Management",
    description: "A web application for managing individual and business clients, automating loyalty-based discounts, creating invoices, exporting them to PDF, and tracking payments.",
    technologies: ["Java 17", "Spring Boot", "MVC", "JPA", "Hibernate", "MySQL", "Thymeleaf", "HTML", "CSS", "Tailwind CSS", "JavaScript"],
    images: [
      "/SystemFacturation/Page d'acceuil.jpg",
      "/SystemFacturation/ModificationClient.jpg",
      "/SystemFacturation/ListeFacture.jpg",
      "/SystemFacturation/Facture.jpg",
      "/SystemFacturation/Client.jpg",
    ],
    video: undefined,
    url: undefined,
    featured: false,
  },
];

const CERTIFICATIONS: readonly CertificationCardData[] = [
  {
    title: "Introduction to Cybersecurity Tools & Cyberattacks",
    issuer: "IBM / Coursera",
    date: "Dec 11, 2026",
    image: "/certifications/previews/introduction-to-cybersecurity-tools-and-cyberattacks.png",
    pdf: "/My%20Certifications/Introduction%20to%20Cybersecurity%20Tools%20%26%20Cyberattacks_Coursera.pdf",
    url: "https://www.coursera.org/account/accomplishments/verify/T4G7FMEO2UEG",
  },
  {
    title: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan / Coursera",
    date: "Nov 9, 2026",
    image: "/certifications/previews/programming-for-everybody.png",
    pdf: "/My%20Certifications/Programming%20for%20Everybody_Coursera.pdf",
    url: "https://www.coursera.org/account/accomplishments/records/RK8YUGFKTLLZ",
  },
  {
    title: "Cyber Security: Essentials",
    issuer: "Macquarie University / Coursera",
    date: "Oct 26, 2026",
    image: "/certifications/previews/cyber-security-essentials.png",
    pdf: "/My%20Certifications/Cyber%20Security%20Essentials_Coursera.pdf",
    url: "https://www.coursera.org/account/accomplishments/records/BGD4L3130519",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "Sep 3, 2026",
    image: "/certifications/previews/networking-basics.png",
    pdf: "/My%20Certifications/Networking_Basics_certificate_Cisco.pdf",
    url: "https://www.credly.com/badges/5cb22ff2-cc8b-44af-8ff2-328dbbfac0c0/linked_in_profile",
  },
  {
    title: "Sensibilisation au numérique",
    issuer: "ENSET / Cisco Networking Academy",
    date: "Sep 2, 2026",
    image: "/certifications/previews/sensibilisation-au-numerique.png",
    pdf: "/My%20Certifications/Digital_Awareness_certificate_Cisco.pdf",
    url: "https://www.credly.com/badges/f932fc7c-1d2a-4752-a6f5-787b0f35a3e3/linked_in_profile",
  },
  {
    title: "Introduction à la cybersécurité",
    issuer: "ENSET / Cisco Networking Academy",
    date: "Sep 2, 2026",
    image: "/certifications/previews/introduction-a-la-cybersecurite.png",
    pdf: "/My%20Certifications/Introduction_to_Cybersecurity_certificate_Cisco.pdf",
    url: "https://www.credly.com/badges/d556c84a-91bb-416c-abd1-39e2a549ebd7/linked_in_profile",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050510] text-cyan-50 font-mono selection:bg-fuchsia-500/30 selection:text-fuchsia-200 overflow-x-hidden">
      {/* Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
        <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-gradient-to-t from-fuchsia-900/20 to-transparent opacity-30" />
      </div>

      <PortfolioHero
        links={LINKS}
        projectCount={PROJECTS.length}
        skillAreaCount={SKILLS.length}
        basePath={basePath}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <AboutSection basePath={basePath} />

        <EducationSection basePath={basePath} />

        <ExperienceSection basePath={basePath} />

        {/* Selected Work */}
        <section id="work" className="scroll-mt-16 min-h-[calc(100vh-4rem)] space-y-8 py-16 xl:relative xl:left-1/2 xl:w-[calc(100vw-3rem)] xl:max-w-[1240px] xl:-translate-x-1/2">
          <header className="space-y-2 border-b border-cyan-900/30 pb-4">
            <h2 className="text-2xl font-bold tracking-widest text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]">
              {"// PROJECTS"}
            </h2>
            <p className="text-xs font-mono text-cyan-700">
              Selected projects in HSE and web application management.
            </p>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 xl:grid-cols-3 auto-rows-fr">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={project.title} project={project} startDelayMs={index * 350} />
            ))}
          </div>
        </section>

        <SkillsSection categories={SKILLS} />

        <CertificationsSection certificates={CERTIFICATIONS} basePath={basePath} />

        {/* Professional Interests */}
        <section id="interests" className="scroll-mt-16 space-y-8 border-t border-cyan-900/30 py-20">
          <header className="space-y-2 border-b border-cyan-900/30 pb-4">
            <h2 className="text-2xl font-bold tracking-widest text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]">
              {"// INTERESTS"}
            </h2>
            <p className="text-xs font-mono text-cyan-700">
              Topics I explore through hands-on learning and practice.
            </p>
          </header>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-5">
            {INTERESTS.map(({ name, icon: Icon }) => (
              <article
                key={name}
                className="group flex min-h-40 flex-col items-center justify-center rounded-2xl border border-cyan-100/10 bg-[#080b14]/75 p-4 text-center shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:border-fuchsia-300/40 hover:shadow-[0_12px_34px_rgba(34,211,238,0.12),0_0_24px_rgba(232,121,249,0.08)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="mb-4 flex h-12 items-center justify-center transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  <Icon aria-hidden="true" className="h-10 w-10 text-cyan-300" strokeWidth={1.7} />
                </div>
                <h3 className="flex min-h-10 items-center justify-center text-sm font-bold leading-tight text-cyan-50">
                  {name}
                </h3>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 py-20 border-t border-cyan-900/30">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <header className="space-y-2 border-b border-cyan-900/30 pb-4 text-left">
              <h2 className="text-2xl font-bold tracking-widest text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]">
                {"// CONTACT"}
              </h2>
              <p className="text-xs font-mono text-cyan-700">
                Interested in cybersecurity, networking, or one of my projects? Feel free to get in touch.
              </p>
            </header>
            <div className="flex flex-col items-center gap-6">
              <a 
                href={`mailto:${LINKS.email}`} 
                className="inline-flex items-center justify-center rounded-full border border-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-2 text-[10px] font-bold tracking-wide text-[#050510] shadow-[0_0_18px_rgba(34,211,238,0.2)] transition-all hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
              >
                EMAIL ME
              </a>
              <div className="flex items-center gap-8 pt-4">
                <SocialLink href={LINKS.github} label="GITHUB" />
                <SocialLink href={LINKS.linkedin} label="LINKEDIN" />
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}

function SocialLink({ href, label }: { href: string, label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-full border border-cyan-100/15 bg-[#080b14]/75 px-4 py-2 text-[10px] font-bold tracking-wide text-cyan-100/70 transition-all hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
    >
      {label}
    </a>
  );
}



