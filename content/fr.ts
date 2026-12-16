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
  nav: { label: "Sections", work: "Réalisations", experience: "Expérience", projects: "Projets", photography: "Photos", services: "Services", contact: "Contact" },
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
    by: { xerus: "Chez Xerus Group", freelance: "Freelance · mon propre client" },
    alt: "Site de {name}",
    altInner: "{name}, page intérieure",
    items: {
      trm: {
        kind: "Site complet pour un fabricant industriel",
        text: "Site complet pour Technique Résistances Maroc, fabricant casablancais de résistances chauffantes industrielles depuis 2006, conçu pour générer des demandes de devis. Les visiteurs configurent une résistance sur mesure en ligne, voient son plan technique coté se mettre à jour en direct, puis l’envoient en demande de devis par formulaire ou WhatsApp.",
        facts: [{ value: "12", label: "gammes de produits, chacune avec sa page" }, { value: "3", label: "façons de demander un devis : formulaire, WhatsApp, téléphone" }],
      },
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
    freelance: {
      company: "Freelance",
      dates: "nov. – déc. 2026",
      role: "Développeur web freelance",
      lead: "Sites web pour les entreprises au Maroc, du premier appel à la mise en ligne. Premier client : Technique Résistances Maroc, un site industriel avec un configurateur de produits en ligne.",
      seeCase: "Voir l’étude de cas",
    },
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
  services: {
    title: "Travaillons ensemble",
    intro: "En parallèle de ma recherche de CDI, je crée des sites web pour les entreprises au Maroc : le même travail que j’ai livré chez Xerus Group, désormais directement avec vous. Un prix fixe, validé par écrit avant de commencer.",
    from: "à partir de {price}",
    fromMonthly: "à partir de {price} / mois",
    includesLabel: "Inclus",
    ask: "En parler sur WhatsApp",
    whatsappMessage: "Bonjour Mohamed, j’ai vu votre site et je suis intéressé(e) par : {offer}.",
    whatsappGeneral: "Bonjour Mohamed, j’ai vu votre site et j’aimerais parler d’un projet de site web.",
    items: {
      showcase: {
        name: "Site vitrine",
        text: "Pour les entreprises, cabinets et studios qui veulent une présence sérieuse en ligne et recevoir des demandes.",
        includes: ["Jusqu’à 5 pages, en français et/ou en anglais", "Rapide sur mobile, optimisé pour Google", "Formulaire de contact et bouton WhatsApp", "Nom de domaine, hébergement et SSL configurés"],
      },
      store: {
        name: "Boutique en ligne",
        text: "Pour les marques prêtes à vendre en ligne, sur Shopify, pour que vous puissiez la gérer vous-même.",
        includes: ["Thème conçu autour de votre marque", "Catalogue, paiement et livraison configurés", "Formation à la gestion des commandes et produits", "Un mois de support après le lancement"],
      },
      care: {
        name: "Maintenance & mises à jour",
        text: "Pour les sites déjà en ligne qui ont besoin de quelqu’un pour s’en occuper.",
        includes: ["Mises à jour, sauvegardes et sécurité", "Domaine, DNS et SSL toujours actifs", "Petites modifications de contenu chaque mois", "Suivi de la vitesse et de la disponibilité"],
      },
    },
    stepsTitle: "Comment ça marche",
    steps: [
      { title: "Appel", text: "Un appel gratuit de 20 minutes pour comprendre votre activité et ce que le site doit faire." },
      { title: "Devis & maquette", text: "Un devis écrit à prix fixe, puis une maquette de la page d’accueil avant toute ligne de code." },
      { title: "Mise en ligne", text: "Je développe, je teste et je mets le site en ligne, puis je vous montre comment le mettre à jour." },
    ],
    whatsapp: "M’écrire sur WhatsApp",
    email: "M’envoyer votre projet",
    emailSubject: "Projet de site web",
    note: "Le prix final dépend du nombre de pages et de fonctionnalités. Réponse sous 24 heures.",
  },
  contact: {
    title: "Construisons quelque chose ensemble.",
    text: "Je recherche un poste en CDI de développeur full-stack junior, disponible immédiatement, Licence Pro en poche, pour contribuer à la qualité et à la performance de vos produits web.",
  },
})
