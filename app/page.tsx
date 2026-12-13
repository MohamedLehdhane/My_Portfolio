import ProjectCard from "./components/ProjectCard";
import type { ProjectCardData } from "./components/ProjectCard";
import ShowMoreGrid from "./components/ShowMoreGrid";
import PortfolioHero from "./components/PortfolioHero";
import SkillsSection from "./components/SkillsSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import CertificationsSection from "./components/CertificationsSection";
import type { CertificationCardData } from "./components/CertificationsSection";
import AboutSection from "./components/AboutSection";
import MotionEffects from "./components/MotionEffects";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./components/SectionHeader";
import Container from "./components/Container";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  PERSON_NAME,
  SITE_URL,
} from "./site-config";
import { Cloud, Network, Radar, Shield, ShieldCheck } from "lucide-react";

const LINKS = {
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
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
    githubUrl: "https://github.com/MohamedLehdhane/SafeFlow-HSE",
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
    githubUrl: "https://github.com/MohamedLehdhane/invoice-management-java",
    featured: false,
  },
  {
    title: "Form'Campus",
    description: "A web application for managing professional training programs, student registrations, and enrollment requests, with an administration dashboard.",
    technologies: ["PHP", "MySQL", "PDO", "HTML", "CSS", "JavaScript"],
    images: [
      "/projects/formcampus/Capture d'écran 2026-12-13 142615.png",
      "/projects/formcampus/Capture d'écran 2026-12-13 142628.png",
      "/projects/formcampus/Capture d'écran 2026-12-13 142640.png",
      "/projects/formcampus/Capture d'écran 2026-12-13 142652.png",
      "/projects/formcampus/Capture d'écran 2026-12-13 142708.png",
      "/projects/formcampus/Capture d'écran 2026-12-13 142724.png",
    ],
    video: undefined,
    url: undefined,
    githubUrl: "https://github.com/MohamedLehdhane/FormCampus",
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
  const personStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON_NAME,
    jobTitle: "Cybersecurity & Digital Trust Engineering Student",
    description:
      "Cybersecurity & Digital Trust engineering student at ENSAJ, focused on networking, information security, and cyber defense.",
    url: SITE_URL,
    image: new URL("/me.png", SITE_URL).toString(),
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "École Nationale des Sciences Appliquées d'El Jadida (ENSAJ)",
    },
    sameAs: [LINKEDIN_URL, GITHUB_URL],
  };

  return (
    <div className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <MotionEffects />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PortfolioHero
        links={LINKS}
        projectCount={PROJECTS.length}
        skillAreaCount={SKILLS.length}
      />

      <main id="main-content" className="pb-20">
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

            <ShowMoreGrid
              itemLabel="Projects"
              className="grid grid-cols-1 items-stretch gap-5 auto-rows-fr md:grid-cols-2 lg:grid-cols-3"
            >
              {PROJECTS.map((project, index) => (
                <ProjectCard key={project.title} project={project} startDelayMs={index * 350} />
              ))}
            </ShowMoreGrid>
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
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
              {INTERESTS.map(({ name, icon: Icon }) => (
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
            <div className="flex flex-col items-start gap-5">
              <a href={`mailto:${LINKS.email}`} className="button-primary">
                Email me
              </a>
              <div className="flex flex-wrap items-center gap-3">
                <SocialLink href={LINKS.github} label="GitHub" />
                <SocialLink href={LINKS.linkedin} label="LinkedIn" />
              </div>
            </div>
          </section>
        </Container>
      </main>

      <footer className="border-t border-[var(--border)] py-7">
        <Container className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Mohamed Lehdhane</span>
          <a className="footer-back-link" href="#top">
            Back to top
          </a>
        </Container>
      </footer>
    </div>
  );
}

function SocialLink({ href, label }: { href: string, label: string }) {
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



