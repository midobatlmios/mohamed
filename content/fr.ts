import type { Dict } from "@/content/dictionary"

/** French typography: a narrow no-break space before ; : ! ? and inside « », so they never wrap alone. */
function typeset<T>(value: T): T {
  if (typeof value === "string") {
    return value.replace(/ ([;:!?»])/g, " $1").replace(/« /g, "« ") as T
  }
  if (Array.isArray(value)) return value.map(typeset) as T
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typeset(v)])) as T
  }
  return value
}

export const fr: Dict = typeset<Dict>({
  meta: {
    title: "Mohamed Bouamlat — Développeur Full-Stack",
    description: "Portfolio de Mohamed Bouamlat, développeur full-stack à Casablanca, au Maroc. Des produits web soignés avec React, Next.js et Laravel.",
    ogDescription: "Des produits web soignés, conçus à Casablanca, au Maroc.",
    ogLocale: "fr_FR",
  },
  skip: "Aller aux réalisations",
  backToTop: "Mohamed Bouamlat, retour en haut",
  nav: { label: "Sections", work: "Réalisations", experience: "Expérience", projects: "Projets", photography: "Photos", contact: "Contact" },
  switchTo: { short: "EN", label: "English version" },
  location: "Casablanca, Maroc",
  hero: {
    role: "Développeur full-stack à Casablanca, je mets en production des sites clients depuis 2025.",
    emailMe: "M’écrire",
    seeWork: "Voir mes réalisations",
    portraitAlt: "Portrait de Mohamed Bouamlat en toge et toque de diplômé",
    badgeLabel: "Disponible immédiatement pour un poste junior en CDI. Aller au contact",
    badgeRing: "Disponible immédiatement · poste junior · ",
    profileLabel: "Profil",
    profile: "Un an d’expérience en agence. Je livre des sites et des applications complets (e-commerce, gestion documentaire, outils RH), du front-end à l’API, puis je les déploie et les maintiens en production. Titulaire d’une Licence Pro Full Stack & DevOps obtenue en 2026.",
    stackLabel: "Stack",
    shipsWith: "En production",
    trainingIn: "En formation",
    contactLabel: "Contact",
  },
  work: {
    title: "Livrés,",
    intro: "Plus de 12 sites clients livrés ou maintenus chez Xerus Group entre novembre 2025 et novembre 2026 : 4 Next.js, 4 Shopify, 4 WordPress.",
  },
  shipped: {
    groups: {
      nextjs: { detail: "4 sites", text: "Sites vitrines responsives et optimisés pour la performance, pour des clients de l’immobilier et de la distribution, développés et déployés." },
      shopify: { detail: "4 boutiques", text: "La première boutique en ligne de chaque client, lancée et gérée en autonomie en Liquid, JS et CSS : thème, catalogue et tunnel de commande définis ensemble, pour ouvrir un nouveau canal de vente." },
      wordpress: { detail: "4 sites · 3 hébergeurs", text: "Sites Elementor Pro maintenus stables et disponibles en production : gestion DNS/SSL et optimisation serveur." },
    },
    homepageOf: "Page d’accueil de {name}",
    openLive: "{name}, ouvrir le site en ligne",
  },
  cases: {
    label: "Études de cas",
    alt: "Site de {name}",
    altInner: "{name}, page intérieure",
    items: {
      gigalab: {
        kind: "Refonte complète du site",
        text: "Refonte complète du site d’un fabricant de tests de diagnostic : deux langues (FR/EN), responsive sur trois formats d’écran.",
        facts: [{ value: "93", label: "Performance Lighthouse sur mobile" }, { value: "2", label: "langues, FR / EN" }, { value: "3", label: "formats d’écran" }],
      },
      afg: {
        kind: "Back-office et site public sur un projet en production",
        text: "Ajout de 3 sections de gestion documentaire au back-office existant (ajout, consultation, suppression) : inventaires d’actifs, rapports du commissaire aux comptes, historique des VL et de l’actif net, tous mis à jour par le client. Ajout de 2 colonnes dynamiques (performances, commissions) sur le site public par import Excel, et d’une page équipe gérée dans Strapi.",
        facts: [{ value: "3", label: "sections documentaires que le client gère seul" }, { value: "2", label: "colonnes alimentées par Excel sur le site public" }],
      },
    },
  },
  experience: {
    title: "Expérience",
    companyDates: "avr. 2025 – nov. 2026",
    role: "Développeur web",
    roleDates: "nov. 2025 – nov. 2026",
    lead: "Plus de 12 sites clients sous Next.js, Shopify et WordPress, ainsi que la refonte de Gigalab et le back-office d’AFG Asset Management.",
    seeWork: "Voir les réalisations",
    recoTranslation: null,
    recoRole: "Cogérant, Xerus Group",
    recoDoc: "Lire la lettre de recommandation",
    recoDocMeta: "PDF",
    internRole: "Stagiaire développeur full-stack",
    internDates: "avr. – mai 2025",
    internship: {
      oumnitrade: {
        text: "Application de gestion des congés qui remplace un processus manuel : les demandes et les validations des employés se font désormais en ligne. Je l’ai poursuivie après le stage pour en faire une plateforme RH complète.",
        more: "Voir le projet SIRH",
        alt: "Écran d’accueil de la plateforme de congés Omnitrade, par Xerus Media",
      },
      sunlux: { text: "Création d’une plateforme vétérinaire, avec intégration de plugins métier spécialisés." },
    },
    codeOnGitHub: "Code sur GitHub",
  },
  projects: {
    title: "Projets personnels",
    kind: "Application full-stack",
    liveDemo: "Démo en ligne",
    items: {
      sirh: {
        name: "SIRH : RH, congés, pointage et paie",
        text: "Commencée pendant mon stage pour Omnitrade, puis poursuivie en projet personnel : un système d’information RH complet, construit autour du Code du travail marocain.",
        alt: "Écran d’accueil de la plateforme de congés Omnitrade",
        points: [
          { label: "Congés et RH", text: "Congés selon le Code du travail marocain (acquisition mensuelle, ancienneté, report, demi-journées), arrêts maladie avec suivi CNSS, validation manager puis RH avec délégation, calendrier d’équipe." },
          { label: "Dossier, pointage, paie", text: "Contrats, carrières, documents avec alertes, attestations PDF, organigramme, import Excel ; retards, heures supplémentaires, bulletins de paie (CNSS, AMO, IR) à double validation ; indicateurs RH (absentéisme, turnover, masse salariale)." },
          { label: "Qualité et sécurité", text: "4 rôles, données sensibles chiffrées, conformité CNDP (loi 09-08), relances automatiques par e-mail, plus de 270 tests automatisés (PHPUnit, Playwright)." },
        ],
      },
      library: {
        name: "Gestion de bibliothèque",
        text: "Application web full-stack couvrant le catalogue, les emprunts, les réservations, les adhésions, les paiements et l’administration.",
        alt: "Accueil du catalogue de la bibliothèque Al Azhar, avec recherche et filtres par genre",
      },
      tasks: {
        name: "Gestionnaire de tâches intelligent",
        text: "Application web full-stack avec tableau Kanban, liste de tâches filtrable, tableau de bord analytique et suggestions de priorité générées par IA.",
        alt: "Écran de connexion de Smart Task Manager",
      },
    },
  },
  background: { title: "Parcours" },
  skills: {
    title: "Compétences",
    labels: { production: "Utilisé en production", learning: "Acquis en formation", tools: "Outils et infra", methods: "Méthodes", languages: "Langues" },
    languages: ["Arabe (langue maternelle)", "Anglais (courant)", "Français (intermédiaire)"],
  },
  education: {
    title: "Formation",
    items: {
      master: {
        title: "Master Big Data & Intelligence Artificielle (M2), en cours",
        place: "Mega Campus, Casablanca",
        text: "Cours le soir et le week-end, compatibles avec un poste à temps plein. Modules suivis : Data Science avec Python, statistiques pour data scientists, traitement des données, BPM & workflow.",
      },
      licence: {
        title: "Licence Pro Développement Web Full Stack & DevOps",
        place: "Supemir, École Supérieure d’Ingénierie et de Management",
        text: "Développement web et mobile (Java, JEE, Angular, React), bases de données (Oracle, MySQL), DevOps, gestion de projet Agile, UML, Unix/Linux.",
        diplomaAlt: "Licence Professionnelle de Supemir, Développement Web Full Stack et DevOps, mention Assez Bien, novembre 2026, identifiants personnels masqués",
        diplomaMeta: "Supemir · nov. 2026",
      },
      ofppt: {
        title: "Technicien spécialisé en développement digital",
        place: "ISGI, Centre Philips",
        text: "HTML/CSS, JavaScript, POO, sites statiques et dynamiques, SQL, frameworks (React, Laravel), méthodes Agile, cloud.",
        diplomaAlt: "Diplôme de Technicien Spécialisé de l’OFPPT, Développement Digital option Web Full Stack, juin 2025, identifiants personnels masqués",
        diplomaMeta: "OFPPT · juin 2025",
      },
    },
    viewDiploma: "Voir le diplôme",
    certifications: {
      title: "Certifications",
      view: "Voir le certificat",
      meta: "Mega Campus · oct. 2026",
      items: {
        devdb: { title: "Développement applicatif et conception des bases de données", alt: "Certificat de formation Mega Campus en Développement Applicatif et Conception des Bases de Données, octobre 2026" },
        frontmobile: { title: "Développement front-end et mobile", alt: "Certificat de formation Mega Campus en Développement Front-End et Mobile, octobre 2026" },
        sysadmin: { title: "Administration des systèmes et bases de données", alt: "Certificat de formation Mega Campus en Administration des Systèmes et Bases de Données, octobre 2026" },
      },
    },
  },
  interests: {
    title: "Centres d’intérêt",
    kickboxing: "Kickboxing",
    reading: "Lecture",
    film: "Cinéma",
    photography: "Photographie",
    shelfTitle: "Dans ma bibliothèque",
    shelfText: "Romans, philosophie et essais en arabe, en français et en anglais : Camus, Maupassant, Balzac, Dostoïevski, Shakespeare, Naguib Mahfouz, Borges, Nietzsche, Amin Maalouf, Mohammed Abed al-Jabri, Abdelkrim Jouiti et bien d’autres.",
    shelf1Alt: "Étagère de classiques français et anglais : Camus, Maupassant, Balzac, Dostoïevski et Shakespeare",
    shelf2Alt: "Étagère de livres en arabe : Naguib Mahfouz, Abdelkrim Jouiti, Mohammed Abed al-Jabri, et des traductions de Nietzsche et de Borges",
    filmsTitle: "Quatre films vers lesquels je reviens toujours",
    filmsText: "Mes films préférés. Tout le reste de ce que je regarde est dans mon journal sur Letterboxd.",
    filmsProfile: "Mon profil Letterboxd",
    films: { nostalgia: "Nostalghia", apocalypse: "Apocalypse Now", theEnd: "The End", distant: "Uzak" },
  },
  photography: {
    title: "Photographie",
    introMany: "{n} photographies, prises par moi. Sélectionnez-en une pour l’afficher en grand.",
    introOne: "1 photographie, prise par moi. Sélectionnez-la pour l’afficher en grand.",
    open: "Ouvrir la photo {n} sur {total} : {alt}",
    scroll: "Défiler",
    view: "Voir",
    viewer: "Visionneuse de photos",
    close: "Fermer la visionneuse",
    prev: "Photo précédente",
    next: "Photo suivante",
    fallbackAlt: "Photographie de Mohamed Bouamlat",
  },
  contact: {
    title: "Construisons quelque chose ensemble.",
    text: "Je recherche un poste en CDI de développeur full-stack junior, disponible immédiatement, Licence Pro en poche, pour contribuer à la qualité et à la performance de vos produits web.",
  },
})
