import type { ProjectCardData } from "./components/ProjectCard";
import PortfolioHero from "./components/PortfolioHero";
import SkillsSection from "./components/SkillsSection";
import EducationSection from "./components/EducationSection";
import ExperienceSection from "./components/ExperienceSection";
import CertificationsSection from "./components/CertificationsSection";
import type { CertificationCardData } from "./components/CertificationsSection";
import AboutSection from "./components/AboutSection";
import MotionEffects from "./components/MotionEffects";
import Container from "./components/Container";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  PERSON_NAME,
  SITE_URL,
} from "./site-config";
import {
  ContactSection,
  InterestsSection,
  PortfolioFooter,
  ProjectsSection,
  SkipLink,
} from "./components/LocalizedPageSections";

const LINKS = {
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
  email: "medhamoud489@gmail.com",
};

const PROJECTS: readonly ProjectCardData[] = [
  {
    id: "safeFlow",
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
    id: "invoiceManagement",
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
    id: "formCampus",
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
    image: "/certifications/previews/introduction-to-cybersecurity-tools-and-cyberattacks.png",
    pdf: "/My%20Certifications/Introduction%20to%20Cybersecurity%20Tools%20%26%20Cyberattacks_Coursera.pdf",
    url: "https://www.coursera.org/account/accomplishments/verify/T4G7FMEO2UEG",
  },
  {
    image: "/certifications/previews/programming-for-everybody.png",
    pdf: "/My%20Certifications/Programming%20for%20Everybody_Coursera.pdf",
    url: "https://www.coursera.org/account/accomplishments/records/RK8YUGFKTLLZ",
  },
  {
    image: "/certifications/previews/cyber-security-essentials.png",
    pdf: "/My%20Certifications/Cyber%20Security%20Essentials_Coursera.pdf",
    url: "https://www.coursera.org/account/accomplishments/records/BGD4L3130519",
  },
  {
    image: "/certifications/previews/networking-basics.png",
    pdf: "/My%20Certifications/Networking_Basics_certificate_Cisco.pdf",
    url: "https://www.credly.com/badges/5cb22ff2-cc8b-44af-8ff2-328dbbfac0c0/linked_in_profile",
  },
  {
    image: "/certifications/previews/sensibilisation-au-numerique.png",
    pdf: "/My%20Certifications/Digital_Awareness_certificate_Cisco.pdf",
    url: "https://www.credly.com/badges/f932fc7c-1d2a-4752-a6f5-787b0f35a3e3/linked_in_profile",
  },
  {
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
      <SkipLink />
      <PortfolioHero
        links={LINKS}
        projectCount={PROJECTS.length}
        skillAreaCount={6}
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

        <Container>
          <ProjectsSection projects={PROJECTS} />
        </Container>

        <Container>
          <SkillsSection />
        </Container>

        <Container>
          <CertificationsSection certificates={CERTIFICATIONS} />
        </Container>

        <Container>
          <InterestsSection />
        </Container>

        <Container>
          <ContactSection links={LINKS} />
        </Container>
      </main>

      <PortfolioFooter />
    </div>
  );
}

