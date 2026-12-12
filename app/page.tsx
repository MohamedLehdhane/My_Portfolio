import ProjectCard from "./components/ProjectCard";
import type { ProjectCardData } from "./components/ProjectCard";
import PortfolioHero from "./components/PortfolioHero";
import SkillsSection from "./components/SkillsSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import CertificationsSection from "./components/CertificationsSection";
import type { CertificationCardData } from "./components/CertificationsSection";
import AboutSection from "./components/AboutSection";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./components/SectionHeader";
import Container from "./components/Container";
import { Cloud, Network, Radar, Shield, ShieldCheck } from "lucide-react";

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
      />

      <main className="relative z-10 pb-20">
        <Container>
          <AboutSection />
        </Container>

        <Container>
          <EducationSection />
        </Container>

        <Container>
          <ExperienceSection />
        </Container>

        {/* Selected Work */}
        <Container>
          <section id="projects" className={SECTION_WRAPPER_CLASS}>
            <SectionHeader
              title="Projects"
              subtitle="Selected projects in HSE and web application management."
            />

            <div className="grid grid-cols-1 items-stretch gap-8 auto-rows-fr md:grid-cols-2">
              {PROJECTS.map((project, index) => (
                <ProjectCard key={project.title} project={project} startDelayMs={index * 350} />
              ))}
            </div>
          </section>
        </Container>

        <Container>
          <SkillsSection categories={SKILLS} />
        </Container>

        <Container>
          <CertificationsSection certificates={CERTIFICATIONS} />
        </Container>

        {/* Professional Interests */}
        <Container>
          <section id="interests" className={SECTION_WRAPPER_CLASS}>
            <SectionHeader
              title="Interests"
              subtitle="Topics I explore through hands-on learning and practice."
            />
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
        </Container>

        {/* Contact */}
        <Container>
          <section id="contact" className={SECTION_WRAPPER_CLASS}>
            <SectionHeader
              title="Contact"
              subtitle="Interested in cybersecurity, networking, or one of my projects? Feel free to get in touch."
            />
            <div className="flex flex-col items-center gap-6 text-center">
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
          </section>
        </Container>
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



