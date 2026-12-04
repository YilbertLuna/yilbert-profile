// Todo el contenido del sitio vive aquí. Para cambiar textos, edita solo este archivo.

export const profile = {
  name: "Yilbert Luna Escobar",
  fullName: "Yilbert Leonardo Luna Escobar",
  title: "Ingeniero de Sistemas · Desarrollador full stack",
  location: "Cúcuta, Colombia",
  available: true,
  intro:
    "Construyo productos completos: la app, el panel, el backend y las automatizaciones que los conectan. Me importa que el software funcione en producción, no solo en la demo.",
  about: [
    "Soy ingeniero de sistemas y desarrollador full stack. Trabajo con React y Next.js en el frontend, Node.js, PostgreSQL y Firebase en el backend, y React Native y Flutter para apps móviles.",
    "Puedo llevar un producto de la idea a producción sin depender de otros: diseño las pantallas, armo el backend, automatizo lo repetitivo y me quedo para mantenerlo cuando ya lo usan personas reales.",
    "Busco la solución simple que resuelve el problema de verdad, mido antes de optimizar y dejo el código documentado para que el que llegue después lo entienda.",
  ],
  email: "yilbert.luna.e@gmail.com",
  phone: "+57 312 310 0441",
  whatsapp: "573123100441",
  github: "https://github.com/YilbertLuna",
  linkedin: "https://linkedin.com/in/yilbertluna",
  cv: "/cv-yilbert-luna.pdf",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { group: "Móvil", items: ["React Native", "Expo", "Flutter", "FlutterFlow"] },
  { group: "Backend", items: ["Node.js", "Express", "APIs REST", "Cloud Functions"] },
  { group: "Datos", items: ["PostgreSQL", "Sequelize", "Firestore"] },
  { group: "Infra", items: ["Firebase", "Docker", "GitHub Actions", "Linux"] },
  { group: "IA y automatización", items: ["Claude", "Claude Code", "n8n"] },
];

export type Project = {
  name: string;
  org: string;
  description: string;
  items?: string[];
  // thumb: recorte legible para la tarjeta; full: la captura completa que se abre al tocarla
  image?: { thumb: string; full: string; alt: string; width: number; height: number };
  highlight?: string;
  tags: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Polingo Laboratorio de Idiomas",
    org: "Polingo Idiomas · App del profesor",
    description:
      "App móvil con la que los profesores ven su agenda, evalúan a los estudiantes y registran la asistencia a clase de cada estudiante.",
    image: {
      thumb: "/proyectos/app-profesor-thumb.webp",
      full: "/proyectos/app-profesor.webp",
      alt: "Pantalla de inicio de la app del profesor con la próxima clase y la agenda del día; los nombres están difuminados",
      width: 1000,
      height: 567,
    },
    highlight: "Publicada en App Store y Google Play",
    tags: ["Flutter", "FlutterFlow", "Firebase"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/co/app/polingo-laboratorio-de-idiomas/id6755315413" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.digideapps.polingoTeacher" },
    ],
  },
  {
    name: "Panel de administración",
    org: "Polingo Idiomas",
    description:
      "Panel web para gestionar grupos, estudiantes, clases, suscripciones y pagos de la academia y su laboratorio.",
    image: {
      thumb: "/proyectos/panel-polingo-thumb.webp",
      full: "/proyectos/panel-polingo.webp",
      alt: "Calendario semanal del panel con las clases de la academia; los nombres están difuminados",
      width: 1000,
      height: 567,
    },
    highlight: "En producción, con CI/CD en GitHub Actions",
    tags: ["Flutter Web", "Firestore", "GitHub Actions"],
  },
  {
    name: "Backend y permisos",
    org: "Polingo Idiomas",
    description:
      "Cloud Functions en Node.js con autenticación y permisos por rol. Operaciones masivas idempotentes para no duplicar registros.",
    tags: ["Node.js", "Cloud Functions", "Firebase Auth"],
  },
  {
    name: "Automatizaciones con n8n",
    org: "Polingo Idiomas",
    description:
      "Flujos que conectan la app, el panel y Firebase para que el trabajo repetitivo se haga solo:",
    items: [
      "Planificación de clases con IA: propone las actividades y el profesor solo las ajusta",
      "Reporte mensual de cada estudiante redactado con IA",
      "Envío del reporte en PDF a las familias, solo para administradores",
      "Correos de bienvenida y avisos a profesores y familias",
      "Creación automática de clases y estado de las suscripciones",
      "Prompts en base de datos y un flujo central de errores",
    ],
    highlight: "98 % menos costo de IA por solicitud (de 0,028 a 0,0005 USD)",
    tags: ["n8n", "IA", "Webhooks", "Firebase"],
  },
  {
    name: "Polingo Nursery School",
    org: "Polingo Idiomas · App y panel",
    description:
      "App para el preescolar: los profesores registran la rutina diaria de cada niño (comida, sueño, higiene) y su evaluación, y las familias lo ven al momento, con chat y fotos del curso. Incluye un panel web para la dirección.",
    image: {
      thumb: "/proyectos/nursery-thumb.webp",
      full: "/proyectos/nursery.webp",
      alt: "Rutina diaria de un niño vista por su familia en la app de Nursery, con datos de prueba",
      width: 1000,
      height: 567,
    },
    highlight: "Reportes con IA de lo académico, la asistencia y el comportamiento",
    tags: ["Flutter", "Firebase", "Cloud Functions"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/co/app/polingo-nurser/id6752624607" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.digideapps.polingoNurserySchool" },
    ],
  },
  {
    name: "Gestión Social",
    org: "Gobernación del Estado Táchira",
    description:
      "Sistema para registrar, buscar y dar seguimiento a trámites sociales. Reemplazó al sistema legado en PHP5. Incluye login JWT y PDF con código QR.",
    highlight: "La institución tramita sus solicitudes con él",
    tags: ["Next.js", "Express", "PostgreSQL", "Docker"],
    links: [
      { label: "Frontend", href: "https://github.com/YilbertLuna/frontend_GestionSocial" },
      { label: "Backend", href: "https://github.com/YilbertLuna/backend_GestionSocial" },
    ],
  },
  {
    name: "PIO",
    org: "Proyecto universitario",
    description:
      "Red social con registro, login, rutas protegidas y publicaciones. Backend, base de datos y frontend corren en contenedores.",
    tags: ["TypeScript", "PostgreSQL", "Docker"],
    links: [{ label: "Código", href: "https://github.com/YilbertLuna/PIO" }],
  },
];

export const jobs = [
  {
    period: "sept. 2025 — nov. 2026",
    role: "Full Stack Developer",
    company: "Polingo Idiomas",
    points: [
      "Desarrollador principal del sistema de gestión: panel web y app de profesores en iOS y Android.",
      "Backend en Cloud Functions con permisos por rol sobre Firestore, Auth y Storage.",
      "Bajé un 98 % el costo de la IA comparando modelos con solicitudes reales y una prueba de carga.",
      "Despliegues, CI/CD y soporte de producción con Crashlytics y auditoría de datos.",
    ],
  },
  {
    period: "feb. 2025 — may. 2025",
    role: "Pasante de desarrollo",
    company: "Gobernación del Estado Táchira",
    points: [
      "Frontend en Next.js y API REST en Express con Sequelize y PostgreSQL, en capas.",
      "Entregué el módulo con el que la institución dejó el sistema legado en PHP5.",
    ],
  },
  {
    period: "sept. 2020 — may. 2025",
    role: "Ingeniería en Sistemas",
    company: "Universidad Bicentenaria de Aragua",
    points: [],
  },
];
