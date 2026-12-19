import type { TranslationShape } from "./types";
import type { en } from "./en";

export const fr = {
  metadata: {
    title: "Mohamed Lehdhane | Étudiant ingénieur en cybersécurité et confiance numérique",
    description:
      "Mohamed Lehdhane étudie la cybersécurité et la confiance numérique à l'ENSAJ, avec un intérêt pour les réseaux et la sécurité des systèmes d'information. Découvrez ses projets et ses compétences techniques.",
  },
  skipLink: "Aller au contenu",
  navigation: {
    label: "Navigation principale",
    about: "À propos",
    education: "Formation",
    experience: "Expérience",
    projects: "Projets",
    skills: "Compétences",
    certifications: "Certifications",
    interests: "Centres d’intérêt",
    connect: "Me contacter",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    chooseLanguage: "Choisir la langue",
  },
  hero: {
    greeting: "Bonjour, je suis",
    role: "Étudiant ingénieur en cybersécurité et confiance numérique",
    institution: "ENSAJ",
    focus: "Domaines",
    focusRoles: ["Sécurité réseau", "Opérations SOC", "Équipe Blue Team", "Sécurité cloud"],
    description:
      "Passionné par la sécurité des réseaux, la cyberdéfense et la création d’environnements numériques sûrs.",
    downloadCv: "Télécharger mon CV (PDF)",
    email: "Courriel",
    quote: "Une bonne sécurité est invisible. Une excellente sécurité est intégrée dès le départ.",
    stats: {
      projects: "PROJETS",
      skillAreas: "DOMAINES DE COMPÉTENCE",
      learning: "EN APPRENTISSAGE CONTINU",
    },
  },
  about: {
    title: "À propos de moi",
    imageAlt: "Mohamed Lehdhane, étudiant ingénieur en cybersécurité et confiance numérique",
    introBeforeName: "Je suis",
    introAfterName:
      ", étudiant ingénieur en cybersécurité et confiance numérique à l’ENSAJ. Je m’intéresse à la cybersécurité et à la défense des réseaux, avec une expérience en développement logiciel. La réalisation de SafeFlow HSE m’a amené à prendre en compte l’authentification avec JWT, le contrôle d’accès par rôles et l’intégrité des données.",
    network:
      "Pour les réseaux, je travaille avec TCP/IP, les VLAN, le routage et la commutation. J’utilise Cisco Packet Tracer pour concevoir et tester des topologies, Wireshark pour analyser le trafic, Nmap pour repérer les hôtes, ports ouverts et services, ainsi que Linux comme environnement de travail.",
    goal:
      "Mon objectif est de rejoindre une équipe SOC comme analyste Blue Team afin de surveiller les événements de sécurité, d’analyser les alertes et de contribuer à la réponse aux incidents. Je m’intéresse également à la sécurité cloud et à la protection des infrastructures modernes.",
  },
  education: {
    title: "Formation",
    subtitle:
      "Un parcours universitaire des systèmes d’information vers la cybersécurité et la confiance numérique.",
    inProgress: "EN COURS",
    relatedSkills: "Compétences associées",
    entries: [
      {
        degree: "Diplôme d’ingénieur d’État en cybersécurité et confiance numérique",
        school: "École Nationale des Sciences Appliquées d'El Jadida (ENSAJ)",
        description: "Formation d’ingénieur axée sur la cybersécurité et la confiance numérique.",
        tags: [],
        logoAlt: "Logo de l’ENSAJ",
        logoUnavailable: "Logo de l’ENSAJ indisponible",
      },
      {
        degree:
          "Licence en sciences et techniques, systèmes d’information et transformation numérique",
        school: "FST Settat",
        description: "Études en systèmes d’information et en transformation numérique.",
        tags: ["Java", "Développement web"],
        logoAlt: "Logo de la FST Settat",
        logoUnavailable: "Logo de la FST Settat indisponible",
      },
      {
        degree: "BTS en développement des systèmes d’information",
        school: "Brevet de Technicien Supérieur",
        description: "Formation en développement des systèmes d’information.",
        tags: ["Linux", ".NET Framework"],
        logoAlt: "Logo du BTS",
        logoUnavailable: "Logo du BTS indisponible",
      },
    ],
  },
  experience: {
    title: "Expérience professionnelle",
    subtitle:
      "Stages chez OCP Phosboucraa, de l’observation des systèmes informatiques au développement full-stack.",
    entries: [
      {
        role: "Stagiaire en ingénierie logicielle (full-stack)",
        company: "OCP Group",
        location: "Laâyoune",
        highlights: [
          "Réalisation de SafeFlow HSE, une plateforme de gestion des incidents HSE, dans le cadre de mon stage de fin d’études",
          "Pilotage de l’analyse des besoins, de la conception, du développement, des tests et du déploiement",
          "Attention particulière portée au contrôle des accès et à l’intégrité des données",
        ],
      },
      {
        role: "Stagiaire en développement web",
        company: "OCP Group",
        location: "Laâyoune",
        highlights: [
          "Conception et développement d’une application web de gestion de flotte de pneumatiques",
          "Participation à l’analyse des besoins, à la conception, au développement et aux tests",
          "Prise en charge de l’intégration de la base de données",
        ],
      },
      {
        role: "Stagiaire en infrastructures informatiques",
        company: "OCP Group",
        location: "Laâyoune",
        highlights: [
          "Stage d’observation au sein du département informatique",
          "Découverte du cycle de développement des applications et des opérations informatiques",
          "Compréhension du rôle des systèmes d’information dans les processus industriels",
        ],
      },
    ],
    technologies: "Technologies utilisées",
    logoAlt: "Logo d’OCP Group",
    logoUnavailable: "Logo d’OCP Group indisponible",
  },
  projects: {
    title: "Projets",
    subtitle: "Projets sélectionnés en HSE et en gestion d’applications web.",
    showMore: "Afficher plus",
    featured: "À la une",
    viewProject: "Voir le projet",
    technologies: "technologies",
    screenshotAlt: "Capture d’écran du projet {project}",
    showMoreButton: "Afficher plus de projets",
    previousImage: "Image précédente de {project}",
    nextImage: "Image suivante de {project}",
    showImage: "Afficher l’image {index} sur {count}",
    pauseSlideshow: "Mettre en pause le diaporama de {project}",
    resumeSlideshow: "Reprendre le diaporama de {project}",
    items: {
      safeFlow: {
        title: "SafeFlow HSE",
        description:
          "Plateforme de gestion de la santé, de la sécurité et de l’environnement permettant de signaler les incidents, d’attribuer les interventions et de suivre leur résolution grâce à un tableau de bord avec statistiques en temps réel et accès par rôles.",
      },
      invoiceManagement: {
        title: "Gestion des clients et des factures",
        description:
          "Application web de gestion des clients particuliers et professionnels, d’automatisation des remises de fidélité, de création et d’export PDF des factures, ainsi que du suivi des paiements.",
      },
      formCampus: {
        title: "Form'Campus",
        description:
          "Application web de gestion des formations professionnelles, des inscriptions étudiantes et des demandes d’admission, avec un tableau de bord d’administration.",
      },
    },
  },
  skills: {
    title: "Compétences techniques",
    subtitle: "Compétences et domaines que j’approfondis actuellement par la pratique.",
    filterLabel: "Filtrer les compétences par catégorie",
    categories: {
      all: "Toutes",
      networking: "Réseaux",
      cybersecurity: "Cybersécurité",
      programming: "Programmation",
      web: "Web et frameworks",
      databases: "Bases de données",
      tools: "Outils",
    },
    items: [
      { name: "Réseaux Cisco", subtitle: "Infrastructure réseau", category: "networking" },
      { name: "TCP/IP", subtitle: "Protocoles Internet", category: "networking" },
      { name: "VLAN", subtitle: "Segmentation réseau", category: "networking" },
      { name: "Routage", subtitle: "Choix des chemins réseau", category: "networking" },
      { name: "Commutation", subtitle: "Connectivité LAN", category: "networking" },
      { name: "Sécurité réseau", subtitle: "Défense des réseaux", category: "cybersecurity" },
      { name: "Linux", subtitle: "Système d’exploitation", category: "cybersecurity" },
      { name: "Wireshark", subtitle: "Analyse de paquets", category: "cybersecurity" },
      { name: "Nmap", subtitle: "Analyse des réseaux", category: "cybersecurity" },
      { name: "Fondamentaux de la cybersécurité", subtitle: "Principes fondamentaux", category: "cybersecurity" },
      { name: "Python", subtitle: "Langage de programmation", category: "programming" },
      { name: "Java", subtitle: "Langage de programmation", category: "programming" },
      { name: "JavaScript", subtitle: "Langage de programmation", category: "programming" },
      { name: "TypeScript", subtitle: "JavaScript avec typage", category: "programming" },
      { name: "SQL", subtitle: "Langage de requête", category: "programming" },
      { name: "HTML", subtitle: "Balisage web", category: "web" },
      { name: "CSS", subtitle: "Mise en forme web", category: "web" },
      { name: "Tailwind CSS", subtitle: "Framework CSS", category: "web" },
      { name: "React", subtitle: "Bibliothèque d’interface", category: "web" },
      { name: "Node.js", subtitle: "Environnement JavaScript", category: "web" },
      { name: "Express.js", subtitle: "Framework web", category: "web" },
      { name: "Spring Boot", subtitle: "Framework Java", category: "web" },
      { name: "MySQL", subtitle: "Base de données relationnelle", category: "databases" },
      { name: "Git", subtitle: "Gestion de versions", category: "tools" },
      { name: "GitHub", subtitle: "Hébergement de code", category: "tools" },
      { name: "VS Code", subtitle: "Éditeur de code", category: "tools" },
      { name: "Cisco Packet Tracer", subtitle: "Simulateur réseau", category: "tools" },
    ],
  },
  certifications: {
    title: "Certifications",
    subtitle: "Formations suivies en cybersécurité, réseaux et programmation.",
    showMore: "Afficher plus",
    showMoreButton: "Afficher plus de certifications",
    viewCredential: "Voir la certification",
    preview: "Aperçu du certificat {title}",
    openPreview: "Ouvrir l’aperçu du certificat {title}",
    closePreview: "Fermer l’aperçu du certificat",
    certificateAlt: "Certificat {title}",
    items: [
      {
        title: "Introduction to Cybersecurity Tools & Cyberattacks",
        issuer: "IBM / Coursera",
        date: "2026-12-11",
      },
      {
        title: "Programming for Everybody (Getting Started with Python)",
        issuer: "University of Michigan / Coursera",
        date: "2026-11-09",
      },
      {
        title: "Cyber Security: Essentials",
        issuer: "Macquarie University / Coursera",
        date: "2026-10-26",
      },
      {
        title: "Networking Basics",
        issuer: "Cisco Networking Academy",
        date: "2026-09-03",
      },
      {
        title: "Sensibilisation au numérique",
        issuer: "ENSET / Cisco Networking Academy",
        date: "2026-09-02",
      },
      {
        title: "Introduction à la cybersécurité",
        issuer: "ENSET / Cisco Networking Academy",
        date: "2026-09-02",
      },
    ],
  },
  interests: {
    title: "Centres d’intérêt",
    subtitle: "Sujets que j’explore par la pratique et l’apprentissage continu.",
    items: ["Opérations SOC", "Équipe Blue Team", "Sécurité réseau", "Cyberdéfense", "Sécurité cloud"],
  },
  contact: {
    title: "Contact",
    subtitle:
      "La cybersécurité, les réseaux ou l’un de mes projets vous intéressent ? N’hésitez pas à me contacter.",
    email: "M’écrire",
  },
  footer: {
    backToTop: "Retour en haut",
  },
} satisfies TranslationShape<typeof en>;
