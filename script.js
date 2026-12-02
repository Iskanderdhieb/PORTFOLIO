const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const navLinks = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("main section[id]")];
const progress = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");
const themeButton = document.querySelector(".theme-toggle");
const langButton = document.querySelector(".lang-toggle");

// Warn on common inspection gestures without blocking the page with a native alert.
const showPrivateWarning = () => {
  let notice = document.querySelector(".private-warning");
  if (!notice) {
    notice = document.createElement("div");
    notice.className = "private-warning";
    notice.innerHTML = '<section class="private-warning-panel" role="alertdialog" aria-modal="true" aria-labelledby="private-warning-title"><div class="private-warning-top"><span><kbd>ESC</kbd><span class="private-warning-esc-label"></span></span><button class="private-warning-close" type="button" aria-label="Close">&times;</button></div><div class="private-warning-content"><span class="private-warning-icon" aria-hidden="true">!</span><h2 id="private-warning-title"></h2><p></p><button class="private-warning-home" type="button"></button></div></section>';
    document.body.append(notice);
    const closeWarning = () => notice.classList.remove("is-visible");
    notice.querySelector(".private-warning-close").addEventListener("click", closeWarning);
    notice.querySelector(".private-warning-home").addEventListener("click", () => {
      closeWarning();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeWarning();
    });
  }
  const isFrench = document.documentElement.lang === "fr";
  notice.querySelector(".private-warning-esc-label").textContent = isFrench ? "pour fermer" : "to close";
  notice.querySelector(".private-warning-close").setAttribute("aria-label", isFrench ? "Fermer" : "Close");
  notice.querySelector("h2").textContent = isFrench ? "Acc\u00e8s non autoris\u00e9" : "Unauthorized Access";
  notice.querySelector("p").textContent = isFrench
    ? "Vous n'\u00eates pas autoris\u00e9 \u00e0 inspecter cette page."
    : "You don't have permission to inspect this page.";
  notice.querySelector(".private-warning-home").textContent = isFrench ? "Retour \u00e0 l'accueil" : "Return to Home";
  notice.classList.add("is-visible");
};

document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  showPrivateWarning();
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const inspectShortcut = key === "f12"
    || (event.ctrlKey && event.shiftKey && ["i", "j", "c"].includes(key))
    || (event.ctrlKey && key === "u");

  if (!inspectShortcut) return;
  event.preventDefault();
  event.stopPropagation();
  showPrivateWarning();
}, true);

const translations = {
  en: {
    title: "Iskander Dhieb | Electrical Engineering",
    themeButton: "Dark",
    langButton: "FR",
    nav: ["About", "Projects", "Skills", "Experience", "Education", "Contact"],
    headerCta: "Download CV",
    videoPlay: "Play video",
    videoHttpRequired: "YouTube needs HTTP/HTTPS. Run ouvrir_portfolio.bat instead of opening index.html directly.",
    videoNote: "Project demonstrations play here using YouTube and require an internet connection.",
    eyebrow: '<span class="status-dot"></span> Electrical Engineering Student | Automation, Embedded Systems & Robotics',
    heroTitle: "Iskander Dhieb",
    heroRole: "Electrical Engineering | Automation | Mechatronics",
    heroIntro: "I design and implement automation, mechatronic, and embedded systems by combining programming, sensors, PLC control, and supervision tools to build reliable industrial solutions.",
    heroPrimary: "Explore my work",
    heroSecondary: "Let's connect",
    aboutIndex: "01 / About",
    aboutTitle: 'Turning ideas into<br><span class="accent">working systems.</span>',
    experienceIndex: "02 / Experience",
    experienceTitle: 'Learning by <span class="accent">building.</span>',
    projectsIndex: "03 / Selected Projects",
    projectsTitle: 'Built to solve<br><span class="accent">real problems.</span>',
    educationIndex: "04 / Education",
    educationTitle: 'Built on a strong<br><span class="accent">technical foundation.</span>',
    contactIndex: "05 / Contact",
    contactTitle: 'Let\'s build something<br><span class="accent">that works.</span>',
    certTitle: "Certifications",
    certText: "Verified certificates and training achievements.",
    projectNote: "Want the technical details?",
    projectMail: "Ask me about a project",
    about: [
      "I enjoy the point where software meets the physical world, where code controls a motor, a sensor informs a decision, and an automated system comes alive.",
      "Through industrial placements at the Tunisian Chemical Group and hands-on engineering projects, I have developed practical experience in PLC programming, SCADA, control systems, electronics and embedded development.",
      "Outside the lab, I lead Robotech Club and teach robotics to young learners. Those roles have sharpened my communication, leadership and ability to make complex ideas approachable."
    ],
    approachTitle: "My approach",
    approachText: "Understand the system. Simplify the problem. Build, test, improve.",
    skills: ["Automation", "Embedded", "Code & Tools"],
    roles: ["Education & Robotics", "Leadership", "Industrial Internship", "End-of-Study Internship", "Industrial Internship", "Industrial Internship", "Industrial Visit"],
    experienceNames: ["Robotics Trainer", "President, Robotech Club", "Engineering Intern", "Auxiliary Steam Boiler Automation", "Auxiliary Boiler System Identification", "Industrial Intern, TCG & TRAPSA", "MAKIA Monastir Industrial Visit"],
    experienceDescriptions: [
      "Design and deliver practical robotics workshops for children aged 8-14 using Arduino and LEGO Mindstorms.",
      "Lead more than 40 members while coordinating technical workshops, engineering projects and competitions.",
      "Analyzed PLC sequences and optimized control logic at the Tunisian Chemical Group, cutting system startup time by 18% and improving operational reliability by 15%; documented findings and maintenance procedures.",
      "Automated an industrial boiler with a Siemens S7-1500 PLC in TIA Portal using Ladder and GRAFCET; implemented 11 PID loops, alarms, and a LabVIEW SCADA interface linked over OPC and tested with PLCSIM.",
      "Identified the boiler system inputs and outputs, studied the operating sequence and practiced industrial automation tools in a real plant environment.",
      "Assisted with electrical panel installation, industrial wiring, preventive maintenance and troubleshooting at Tunisian Chemical Group and TRAPSA; contributed to 98% system availability.",
      "Automotive diagnostics visit exploring gasoline injection, electronic engine management, hybrid powertrains and electric vehicles."
    ],
    projectStatus: "Academic engineering study · Completed",
    projects: [
      ["Auxiliary Boiler Automation", "Automated and supervised an auxiliary steam boiler with a Siemens S7-1500, TIA Portal (Ladder/GRAFCET), 11 PID loops and alarm handling. Built a LabVIEW SCADA interface, linked it to the PLC over OPC and tested the system with PLCSIM."],
      ["Automated Storage & Retrieval", "Programmed a Festo storage and retrieval station with 25+ I/O, five shelves, encoder feedback, servo-driven X/Z axes and a pneumatic Y-axis gripper. Reported results: 35% higher throughput and 28% shorter cycle time."],
      ["Cardiac Monitoring System", "Built an ESP32 cardiovascular monitoring and support prototype with a MAX30102 sensor, physiological data acquisition and pump-control logic. The project reports an accuracy margin of \u00b12%."],
      ["Concrete Batching Plant", "Automated a concrete batching process with PLC-controlled dosing and mixing, HMI monitoring, level indicators, alarms, and manual and automatic operating modes."],
      ["Mastercam CNC Machining", "Created a CAD/CAM workflow from a SolidWorks part and STEP export to Mastercam toolpaths, CNC simulation and final G-code, including contour milling, roughing and pocketing."],
      ["Class D Audio Amplifier PCB", "Designed and tested a Class D amplifier PCB with analog signal conditioning, a PWM comparator, MOSFET drive, output filtering and noise control."],
      ["Conveyor Automation", "Integrated Siemens PLC and HMI control for a conveyor, with a real-time monitoring interface and tested operating sequence. The project also covers troubleshooting and factory automation logic."],
      ["Intelligent Warehouse Automation", "Programmed a Siemens S7-1214 with OB/FC blocks and Grafcet, then supervised a Factory I/O 3D warehouse through LabVIEW SCADA, OPC UA and NetToPLCSim."],
      ["Servo Motor Control", "Used an ESP32 and HC-SR04 ultrasonic sensor to position a servo from 0\u00b0 to 90\u00b0 based on distance thresholds. Added a local Wi-Fi interface with live readings and measurement logs."],
      ["Pumping Station Automation", "Programmed a Siemens S7-1200 (CPU 1212C) in SCL and built a KTP700 HMI in TIA Portal V16 for three-pump alternation, reservoir-level control, alarms and emergency-stop handling."],
      ["Smart Home Control", "Monitored temperature and humidity and automated heating, humidification and ventilation to support indoor comfort control."],
      ["Autonomous Terrain Robot", "Built a four-wheel autonomous robot using an ESP32, DC motor control and QTR sensors for navigation and obstacle handling."],
      ["3-Floor Elevator Automation", "Automated a three-floor elevator model with cabin and floor calls, position sensing, initialization, emergency-stop alerts, upward-priority request handling and protected manual controls."],
      ["Power Inverter Design", "Designed an inverter schematic and PCB layout in Altium Designer as a power-electronics design project."],
      ["AI-Based Predictive Maintenance", "Applied XGBoost to operational data to identify abnormal conditions and support predictive and corrective actions aimed at reducing downtime and production losses."],
      ["Machine Vision Quality Inspection", "Built an automated metal-part inspection in Cognex In-Sight Explorer EasyBuilder. PatMax locates shifted or rotated parts; brightness checks verify both holes, surface inspection finds defects, and width is checked against a 405\u2013415 px tolerance. A combined PASS/FAIL result supports defect tracking."],
    ],
    education: [
      ["Engineering Degree<br>in Electrical Engineering", "Polytech Monastir", "Automation · Industrial Computing · Embedded Systems · Control"],
      ["Bachelor's Degree<br>in Electrical Engineering", "ISET Mahdia", "Automation & Industrial Computing"]
    ],
    certificates: [
      ["Dassault Systemes", "SOLIDWORKS CAD Design Associate", "CSWA certification in mechanical design and CAD fundamentals."],
      ["Dassault Systemes", "SOLIDWORKS Electrical Design Associate", "Electrical design certification for schematic and electrical project workflows."],
      ["INJAZ Tunisia · PMI", "Project Management Course", "Participation certificate covering project management foundations and leadership skills."],
      ["Technical Training", "Python Certificate", "Python programming certificate focused on practical coding foundations."],
    ],
    activitiesTitle: "Leadership & Activities",
    activitiesKicker: "ACTIVITIES",
    languagesKicker: "LANGUAGES",
    activities: ["IEEE Student Chapter TSYP member", "Tunisian Red Crescent volunteer"],
    activityMetrics: ["Events", "Participants", "Volunteer hours", "Beneficiaries"],
    languageItems: [["Arabic", "Native"], ["English", "Intermediate"], ["French", "Intermediate"]],
    languagesTitle: "Languages",
        contactText: "I am seeking an end-of-studies project (PFE) in Industry 5.0, focused on dependable, human-centric industrial systems and operational excellence."
  },  fr: {
    title: "Iskander Dhieb | Génie électrique",
    themeButton: "Sombre",
    langButton: "EN",
    nav: ["À propos", "Projets", "Compétences", "Expérience", "Formation", "Contact"],
    headerCta: "Télécharger CV",
    videoPlay: "Lire la vidéo",
    videoHttpRequired: "YouTube necessite HTTP/HTTPS. Lancez ouvrir_portfolio.bat au lieu d ouvrir index.html directement.",
    videoNote: "Les videos de demonstration se lisent ici via YouTube et necessitent une connexion Internet.",
    eyebrow: '<span class="status-dot"></span> Étudiant en génie électrique | Automatisme, systèmes embarqués & robotique',
    heroTitle: "Iskander Dhieb",
    heroRole: "Génie électrique | Automatisme | Mécatronique",
    heroIntro: "Je conçois et réalise des systèmes automatisés, mécatroniques et embarqués en combinant programmation, capteurs, contrôle PLC et outils de supervision pour créer des solutions industrielles fiables.",
    heroPrimary: "Voir mes projets",
    heroSecondary: "Me contacter",
    aboutIndex: "01 / À propos",
    aboutTitle: 'Transformer les idées en<br><span class="accent">systèmes fonctionnels.</span>',
    experienceIndex: "02 / Expérience",
    experienceTitle: 'Apprendre en <span class="accent">réalisant.</span>',
    projectsIndex: "03 / Projets sélectionnés",
    projectsTitle: 'Conçus pour résoudre<br><span class="accent">des problèmes réels.</span>',
    educationIndex: "04 / Formation",
    educationTitle: 'Une base technique<br><span class="accent">solide.</span>',
    contactIndex: "05 / Contact",
    contactTitle: 'Construisons quelque chose<br><span class="accent">qui fonctionne.</span>',
    certTitle: "Certifications",
    certText: "Certificats validés et formations réalisées.",
    projectNote: "Vous voulez les détails techniques ?",
    projectMail: "Discuter d'un projet",
    about: [
      "J'aime le moment où le logiciel rencontre le monde physique : le code commande un moteur, un capteur aide à prendre une décision, et un système automatisé prend vie.",
      "Grâce à mes stages industriels au Groupe Chimique Tunisien et à mes projets pratiques, j'ai développé une expérience en programmation PLC, SCADA, systèmes de contrôle, électronique et systèmes embarqués.",
      "En dehors du laboratoire, je dirige le club Robotech et j'enseigne la robotique aux jeunes. Ces expériences ont renforcé ma communication, mon leadership et ma capacité à expliquer des idées techniques."
    ],
    approachTitle: "Ma méthode",
    approachText: "Comprendre le système. Simplifier le problème. Construire, tester, améliorer.",
    skills: ["Automatisme", "Embarqué", "Code & Outils"],
    roles: ["Formation & Robotique", "Leadership", "Stage industriel", "Stage de fin d'études", "Stage industriel", "Stage industriel", "Visite industrielle"],
    experienceNames: ["Formateur en robotique", "President, Robotech Club", "Stagiaire ingenierie", "Automatisation chaudiere auxiliaire", "Identification du systeme chaudiere", "Stage industriel, GCT et TRAPSA", "Visite automobile chez MAKIA Monastir"],
    experienceDescriptions: [
      "Conception et animation d'ateliers pratiques de robotique pour des enfants de 8 à 14 ans avec Arduino et LEGO Mindstorms.",
      "Encadrement de plus de 40 membres et coordination d'ateliers techniques, de projets d'ingénierie et de compétitions.",
      "Analyse des sequences PLC et optimisation de la commande au Groupe Chimique Tunisien : demarrage reduit de 18 %, fiabilite amelioree de 15 % et procedures documentees.",
      "Automatisation chaudiere avec un automate Siemens S7-1500 sous TIA Portal (Ladder et GRAFCET), 11 boucles PID, alarmes et supervision LabVIEW via OPC, testee avec PLCSIM.",
      "Identification des entrées/sorties du système chaudière, étude de la séquence de fonctionnement et pratique d'outils d'automatisation en environnement industriel.",
      "Installation de tableaux et cablage industriel, maintenance preventive et depannage chez le Groupe Chimique Tunisien et TRAPSA ; contribution a une disponibilite systeme de 98 %.",
      "Visite de diagnostic automobile consacr\u00e9e \u00e0 l\u2019injection essence, \u00e0 la gestion \u00e9lectronique du moteur, aux motorisations hybrides et aux v\u00e9hicules \u00e9lectriques."
    ],
    projectStatus: "Étude d'ingénierie académique · Terminée",
    projects: [
      ["Automatisation d'une chaudiere auxiliaire", "Automatisation et supervision d'une chaudi\u00e8re auxiliaire avec Siemens S7-1500, TIA Portal (Ladder/GRAFCET), 11 boucles PID et gestion des alarmes. Interface SCADA LabVIEW reli\u00e9e \u00e0 l'automate via OPC et test\u00e9e avec PLCSIM."],
      ["Stockage automatise (AS/RS)", "Programmation d'une station Festo de stockage/r\u00e9cup\u00e9ration avec plus de 25 E/S, cinq rayonnages, retour encodeur, axes X/Z servo-command\u00e9s et pr\u00e9henseur pneumatique sur l'axe Y. R\u00e9sultats rapport\u00e9s : d\u00e9bit +35 % et temps de cycle -28 %."],
      ["Systeme de monitoring cardiaque", "Prototype ESP32 de suivi et d'assistance cardiovasculaire avec capteur MAX30102, acquisition de donn\u00e9es physiologiques et commande de pompe. Le projet indique une marge de pr\u00e9cision de \u00b12 %."],
      ["Centrale a beton", "Automatisation d'une centrale \u00e0 b\u00e9ton : dosage et malaxage pilot\u00e9s par automate, supervision HMI, indicateurs de niveau, alarmes et modes manuel/automatique."],
      ["Usinage CNC avec Mastercam", "Workflow CAO/FAO de la pi\u00e8ce SolidWorks \u00e0 l'export STEP, aux parcours d'outils Mastercam, \u00e0 la simulation CNC et au G-code, avec fraisage de contour, \u00e9bauche et poches."],
      ["PCB amplificateur audio Class D", "Conception et test d'un PCB d'amplificateur Class D : conditionnement analogique, comparateur PWM, commande MOSFET, filtrage de sortie et contr\u00f4le du bruit."],
      ["Automatisation d'un convoyeur", "Int\u00e9gration d'un automate Siemens et d'une HMI pour un convoyeur, avec interface de supervision en temps r\u00e9el et s\u00e9quence de fonctionnement test\u00e9e. Le projet comprend aussi le diagnostic et la logique d'automatisation."],
      ["Automatisation d'un entrepot intelligent", "Programmation d'un Siemens S7-1214 en blocs OB/FC et Grafcet, puis supervision d'un entrep\u00f4t 3D Factory I/O avec LabVIEW SCADA, OPC UA et NetToPLCSim."],
      ["Controle de servomoteur", "Commande d'un servomoteur par ESP32 et capteur ultrason HC-SR04 : positionnement de 0\u00b0 \u00e0 90\u00b0 selon la distance, interface Wi-Fi locale, mesures en direct et journalisation."],
      ["Automatisation d'une station de pompage", "Programmation SCL d'un Siemens S7-1200 (CPU 1212C) et interface KTP700 sous TIA Portal V16 pour l'alternance de trois pompes, le contr\u00f4le du niveau du r\u00e9servoir, les alarmes et l'arr\u00eat d'urgence."],
      ["Controle de maison intelligente", "Suivi de la temp\u00e9rature et de l'humidit\u00e9 et automatisation du chauffage, de l'humidification et de la ventilation pour r\u00e9guler le confort int\u00e9rieur."],
      ["Robot autonome tout-terrain", "Robot autonome \u00e0 quatre roues bas\u00e9 sur ESP32, avec commande des moteurs CC, navigation par capteurs QTR et gestion des obstacles."],
      ["Automatisation d'un ascenseur a 3 etages", "Automatisation d'une maquette d'ascenseur \u00e0 trois \u00e9tages : appels cabine/paliers, capteurs de position, initialisation, alertes d'arr\u00eat d'urgence, priorit\u00e9 \u00e0 la mont\u00e9e et commandes manuelles s\u00e9curis\u00e9es."],
      ["Conception onduleur", "Conception du sch\u00e9ma et du circuit imprim\u00e9 d'un onduleur sous Altium Designer, dans le cadre d'un projet d'\u00e9lectronique de puissance."],
      ["Maintenance predictive par IA", "Application de XGBoost aux donn\u00e9es op\u00e9rationnelles pour rep\u00e9rer les anomalies et soutenir des actions pr\u00e9dictives et correctives visant \u00e0 r\u00e9duire les arr\u00eats et les pertes de production."],
      ["Inspection qualite par vision industrielle", "Inspection automatis\u00e9e de pi\u00e8ces m\u00e9talliques avec Cognex In-Sight Explorer EasyBuilder. PatMax rep\u00e8re les pi\u00e8ces d\u00e9cal\u00e9es ou tourn\u00e9es ; les contr\u00f4les de luminosit\u00e9 v\u00e9rifient les deux trous, l'inspection de surface d\u00e9tecte les d\u00e9fauts et la largeur respecte une tol\u00e9rance de 405 \u00e0 415 px. Le r\u00e9sultat PASS/FAIL facilite le suivi des d\u00e9fauts."],
    ],
    education: [
      ["Cycle ingénieur<br>en génie électrique", "Polytech Monastir", "Automatisme · Informatique industrielle · Systèmes embarqués · Contrôle"],
      ["Licence<br>en génie électrique", "ISET Mahdia", "Automatisme & Informatique industrielle"]
    ],
    certificates: [
      ["Dassault Systemes", "SOLIDWORKS CAD Design Associate", "Certification CSWA en conception mécanique et bases de la CAO."],
      ["Dassault Systemes", "SOLIDWORKS Electrical Design Associate", "Certification en conception électrique pour schémas et projets électriques."],
      ["INJAZ Tunisia · PMI", "Cours de gestion de projet", "Certificat de participation couvrant les bases de la gestion de projet et du leadership."],
      ["Formation technique", "Certificat Python", "Certificat de programmation Python axé sur les bases pratiques du code."],
    ],
    activitiesTitle: "Leadership et activites",
    activitiesKicker: "ACTIVITES",
    languagesKicker: "LANGUES",
    activities: ["Membre de la branche etudiante IEEE TSYP", "Benevole au Croissant-Rouge tunisien"],
    activityMetrics: ["Evenements", "Participants", "Heures de benevolat", "Beneficiaires"],
    languageItems: [["Arabe", "Natif"], ["Anglais", "Intermediaire"], ["Francais", "Intermediaire"]],
    languagesTitle: "Langues",
        contactText: "Recherche d'un projet de fin d'etudes (PFE) en Industrie 5.0, axe sur des systemes industriels fiables, centres sur l'humain et l'excellence operationnelle."
  }
};

const setContent = (selector, value, property = "innerHTML") => {
  const element = document.querySelector(selector);
  if (element) element[property] = value;
};

const applyLanguage = (lang) => {
  const copy = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.title = copy.title;
  langButton.textContent = copy.langButton;
  document.querySelectorAll(".youtube-lazy").forEach((container) => {
    const button = container.querySelector(".video-launch");
    const error = container.querySelector(".video-error");
    if (button) {
      const title = container.dataset.videoTitle || "";
      button.querySelector(".video-launch-label").textContent = copy.videoPlay;
      button.setAttribute("aria-label", `${copy.videoPlay}: ${title}`);
    }
    if (error && !error.hidden) error.textContent = copy.videoHttpRequired;
  });
  navLinks.forEach((link, index) => {
    if (copy.nav[index]) link.textContent = copy.nav[index];
  });
  setContent(".header-cta", copy.headerCta);
  setContent(".video-provider-note", copy.videoNote, "textContent");
  setContent(".eyebrow", copy.eyebrow);
  setContent("h1", copy.heroTitle);
  setContent(".hero-role", copy.heroRole, "textContent");
  setContent(".hero-intro", copy.heroIntro, "textContent");
  setContent(".button-primary", copy.heroPrimary);
  setContent(".button-ghost", copy.heroSecondary, "textContent");
  setContent("#about .section-index", copy.aboutIndex, "textContent");
  setContent("#about .section-heading h2", copy.aboutTitle);
  setContent("#experience .section-index", copy.experienceIndex, "textContent");
  setContent("#experience .section-heading h2", copy.experienceTitle);
  setContent("#projects .section-index", copy.projectsIndex, "textContent");
  setContent("#projects .section-heading h2", copy.projectsTitle);
  setContent("#education .section-index", copy.educationIndex, "textContent");
  setContent("#education .section-heading h2", copy.educationTitle);
  setContent("#contact .section-index", copy.contactIndex, "textContent");
  setContent("#contact h2", copy.contactTitle);
  setContent(".cert-heading span", copy.certTitle, "textContent");
  setContent(".cert-heading p", copy.certText, "textContent");
  setContent(".project-note span", copy.projectNote, "textContent");
  setContent(".project-note a", copy.projectMail, "textContent");
  document.querySelectorAll(".about-copy p").forEach((paragraph, index) => {
    if (copy.about[index]) paragraph.textContent = copy.about[index];
  });
  setContent(".engineering-note span", copy.approachTitle, "textContent");
  setContent(".engineering-note p", copy.approachText, "textContent");
  document.querySelectorAll(".skill-group > span").forEach((skill, index) => {
    if (copy.skills[index]) skill.textContent = copy.skills[index];
  });
  document.querySelectorAll(".timeline-item").forEach((item, index) => {
    const role = item.querySelector(".role-type");
    const title = item.querySelector("h3");
    const description = item.querySelector(".timeline-content > p:last-child");
    if (copy.roles[index] && role) role.textContent = copy.roles[index];
    if (copy.experienceNames[index] && title) title.textContent = copy.experienceNames[index];
    if (copy.experienceDescriptions[index] && description) description.textContent = copy.experienceDescriptions[index];
  });
  setContent(".project-status", copy.projectStatus, "textContent");
  document.querySelectorAll(".project-card").forEach((card, index) => {
    const copyIndex = Number(card.dataset.copyIndex ?? index);
    const title = card.querySelector("h3");
    const description = card.querySelector(".project-copy > p:last-child, :scope > p:last-child");
    if (copy.projects[copyIndex]?.[0] && title) title.textContent = copy.projects[copyIndex][0];
    if (copy.projects[copyIndex]?.[1] && description) description.textContent = copy.projects[copyIndex][1];
  });
  document.querySelectorAll(".education-card").forEach((card, index) => {
    const title = card.querySelector("h3");
    const school = card.querySelector("p");
    const focus = card.querySelector("small");
    if (copy.education[index]?.[0] && title) title.innerHTML = copy.education[index][0];
    if (copy.education[index]?.[1] && school) school.textContent = copy.education[index][1];
    if (copy.education[index]?.[2] && focus) focus.textContent = copy.education[index][2];
  });
  document.querySelectorAll(".certificate-card").forEach((card, index) => {
    const provider = card.querySelector("small");
    const title = card.querySelector("h3");
    const description = card.querySelector("p");
    if (copy.certificates[index]?.[0] && provider) provider.textContent = copy.certificates[index][0];
    if (copy.certificates[index]?.[1] && title) title.textContent = copy.certificates[index][1];
    if (copy.certificates[index]?.[2] && description) description.textContent = copy.certificates[index][2];
  });
  document.querySelector('[data-profile="activities-title"]').textContent = copy.activitiesTitle;
  document.querySelector('[data-profile="activities-kicker"]').textContent = copy.activitiesKicker;
  document.querySelector('[data-profile="languages-kicker"]').textContent = copy.languagesKicker;
  document.querySelector('[data-profile="activities-1"]').textContent = copy.activities[0];
  document.querySelector('[data-profile="activities-2"]').textContent = copy.activities[1];
  copy.activityMetrics.forEach((label, index) => {
    document.querySelector(`[data-profile="activity-metric-${index + 1}"]`).textContent = label;
  });
  document.querySelector('[data-profile="languages-title"]').textContent = copy.languagesTitle;
  copy.languageItems.forEach(([name, level], index) => {
    document.querySelector(`[data-profile="language-name-${index + 1}"]`).textContent = name;
    document.querySelector(`[data-profile="language-level-${index + 1}"]`).textContent = level;
  });
  setContent("#contact .contact-card > p:not(.section-index)", copy.contactText, "textContent");
  localStorage.setItem("portfolio-lang", lang);
};

const applyTheme = (theme) => {
  document.body.dataset.theme = theme;
  themeButton.textContent = theme === "dark"
    ? (document.documentElement.lang === "fr" ? "Clair" : "Light")
    : (document.documentElement.lang === "fr" ? "Sombre" : "Dark");
  localStorage.setItem("portfolio-theme", theme);
};

document.querySelectorAll(".youtube-lazy .video-launch").forEach((button) => {
  button.addEventListener("click", () => {
    const container = button.closest(".youtube-lazy");
    const error = container.querySelector(".video-error");
    const protocol = window.location.protocol;

    if (protocol !== "http:" && protocol !== "https:") {
      error.hidden = false;
      error.textContent = translations[document.documentElement.lang].videoHttpRequired;
      return;
    }

    document.querySelectorAll(".youtube-lazy.is-loaded").forEach((activePlayer) => {
      activePlayer.querySelector("iframe")?.remove();
      activePlayer.classList.remove("is-loaded");
    });

    const videoId = container.dataset.videoId;
    const playerUrl = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`);
    playerUrl.search = new URLSearchParams({
      playsinline: "1",
      rel: "0",
      enablejsapi: "1",
      origin: window.location.origin,
    }).toString();

    const player = document.createElement("iframe");
    player.className = "youtube-embed";
    player.src = playerUrl.toString();
    player.title = container.dataset.videoTitle;
    player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allowFullscreen = true;
    player.setAttribute("loading", "eager");
    error.hidden = true;
    container.append(player);
    container.classList.add("is-loaded");
  });
});
const savedLang = localStorage.getItem("portfolio-lang") || "en";
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyLanguage(savedLang);
applyTheme(savedTheme);

themeButton.addEventListener("click", () => {
  applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
});

langButton.addEventListener("click", () => {
  const nextLang = document.documentElement.lang === "fr" ? "en" : "fr";
  applyLanguage(nextLang);
  applyTheme(document.body.dataset.theme || "light");
});

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
  backToTop.classList.toggle("visible", window.scrollY > 600);
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.setProperty("--delay", `${entry.target.dataset.delay || 0}ms`);
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  // Content remains visible unless the observer was created successfully.
  document.documentElement.classList.add("reveal-observer-ready");
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".pdf-carousel").forEach((carousel) => {
  const frame = carousel.querySelector("iframe");
  const counter = carousel.querySelector("b");
  const pdf = carousel.dataset.pdf;
  const pages = Number(carousel.dataset.pages || 1);
  const interval = Number(carousel.dataset.interval || 3500);
  let page = 1;

  if (!frame || !counter || !pdf || pages < 2) return;

  window.setInterval(() => {
    page = page >= pages ? 1 : page + 1;
    frame.src = `${pdf}#page=${page}&toolbar=0&navpanes=0&scrollbar=0&view=FitH`;
    counter.textContent = String(page);
  }, interval);
});
