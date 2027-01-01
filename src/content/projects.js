import { media } from "./media";

export const featuredThesis = {
  id: "sisp",
  name: "SISP & ARIA",
  eyebrow: "Flagship BSCS thesis",
  description:
    "A student information and services portal with an academic advisory chat system for Regis Marie College.",
  status: "Deployed academic thesis project",
  role: "Frontend and portal/advisory integration",
  stack: ["Next.js", "NestJS", "FastAPI", "PostgreSQL", "pgvector"],
  collaborators: [
    "Raynan S. Abuck",
    "John Lester L. Dematera",
    "Jiro James Simon",
  ],
  fullTitle:
    "Web-Based Student Information and Services Portal (SISP) with a Hybrid NLP- and Semantic-Based Academic Advisory Chat System for Regis Marie College",
  context:
    "Students need a clear path to school information, academic records, document requests, and advisory support. Our BSCS thesis brings these services into a connected portal for Regis Marie College.",
  contribution:
    "I contributed responsive frontend experiences and worked on connecting portal workflows with the ARIA academic advisory interface.",
  decisions: [
    {
      title: "A clear path into student services",
      text: "Organize public school information and role-based portal journeys so visitors can find the service they need.",
    },
    {
      title: "Connect the interface to the system",
      text: "Bring Next.js interfaces together with NestJS services, authentication, records, and request workflows.",
    },
    {
      title: "Academic guidance in context",
      text: "Connect ARIA's chat interface with FastAPI services and PostgreSQL/pgvector-backed semantic retrieval.",
    },
  ],
  outcome:
    "A deployed thesis platform connecting a public school site, student services, and the ARIA advisory interface. Our bound thesis and bookbind submission mark the academic work behind the application.",
  liveUrl: "https://sisp-rmc.vercel.app",
  githubUrl: "https://github.com/Lester0961/sisp",
  image: {
    ...media.sisp,
    alt: "SISP public homepage for Regis Marie College",
  },
};

export const selectedProjects = [
  {
    id: "srs",
    name: "ScholarMatch PH",
    eyebrow: "Scholarship recommendation system",
    description:
      "An explainable matching experience that helps students explore scholarships through eligibility rules and weighted criteria.",
    status: "Academic team project",
    role: "Student-facing flow and recommendation interface",
    stack: ["Next.js", "Express", "Supabase", "Prisma"],
    collaborators: ["Jiro James C. Simon"],
    context:
      "Scholarship discovery can be fragmented, especially when qualification rules are difficult to compare. This team project explores a clearer way to connect student profiles with scholarship information.",
    contribution:
      "I designed the student-facing flow and presented weighted recommendation logic through a focused, responsive interface.",
    decisions: [
      {
        title: "Make eligibility understandable",
        text: "Show qualification signals alongside recommendations so students have context for a potential match.",
      },
      {
        title: "Guide the discovery flow",
        text: "Connect profile information, scholarship browsing, and recommendation explanations in a consistent student journey.",
      },
    ],
    outcome:
      "A deployed academic application presenting scholarship discovery as a guided matching journey with clearer eligibility information.",
    liveUrl: "https://srs-frontend-mu.vercel.app",
    githubUrl: "https://github.com/Lester0961/SRS",
    image: {
      ...media.srs,
      alt: "ScholarMatch PH scholarship recommendation homepage",
    },
  },
  {
    id: "vertica",
    name: "Vertica Residences",
    eyebrow: "Property platform exploration",
    description:
      "A fictional residence discovery and management platform with unit browsing, interactive building views, and role-based portals.",
    status: "Fictional academic demonstration",
    role: "Public discovery and connected platform experience",
    stack: ["Next.js", "Supabase", "Three.js", "Tailwind"],
    collaborators: [],
    context:
      "Property discovery often separates listings, availability, and follow-up. Vertica explores how these steps can share a connected interface in an academic demonstration.",
    contribution:
      "I built the connected platform experience across public discovery, availability exploration, recommendations, and role-based operations.",
    decisions: [
      {
        title: "Let people explore the building",
        text: "Use interactive building views alongside ordinary unit information to connect a residence with its physical context.",
      },
      {
        title: "Keep journeys connected",
        text: "Bring browsing, recommendations, and inquiry paths together while supporting distinct resident and operations interfaces.",
      },
    ],
    outcome:
      "A deployed academic demonstration with public residence browsing and resident, admin, security, and maintenance portal structures.",
    liveUrl: "https://vertica-residences.vercel.app",
    githubUrl: "https://github.com/Lester0961/vertica",
    image: {
      ...media.vertica,
      alt: "Vertica Residences homepage with a residential exterior and unit discovery interface",
    },
  },
];

export const supportingProjects = [
  {
    id: "plwm",
    name: "PLWM-MCC Church Platform",
    eyebrow: "Community volunteer work",
    description:
      "A church management and attendance platform with member records, events, check-in, and a member portal.",
    status: "Live community system",
    role: "Volunteer full stack engineer",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Go", "Supabase"],
    collaborators: [],
    context:
      "PLWM Manila Central Church uses a custom platform for member records, events, ministry content, giving workflows, and attendance.",
    contribution:
      "I design, develop, deploy, and maintain the platform end to end, covering frontend, backend APIs, database, authentication, testing, and documentation.",
    decisions: [
      {
        title: "Keep check-in working at events",
        text: "Support offline-capable attendance check-in with QR codes.",
      },
      {
        title: "Give each role its own workspace",
        text: "Provide role-based administration, member records, and a member portal, with a separate status site.",
      },
      {
        title: "Make reports ready to present",
        text: "Let church staff download PowerPoint reports.",
      },
    ],
    outcome:
      "A deployed church platform that I continue to maintain as a volunteer.",
    liveUrl: "https://mcc.plwm.app",
    image: null,
  },
  {
    id: "crunchify",
    name: "Crunchify Wholesale",
    eyebrow: "Trial project",
    description:
      "A wholesale product catalog with inquiry forms, email notifications, and a staff inbox.",
    status: "Deployed trial project",
    role: "Web development and deployment",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    collaborators: [],
    context:
      "A trial website for presenting wholesale products and collecting wholesale and media inquiries.",
    contribution:
      "I built and deployed the catalog, the inquiry forms, email notifications, and the staff inbox.",
    decisions: [
      {
        title: "Separate inquiry paths",
        text: "Give wholesale and media inquiries their own forms.",
      },
      {
        title: "Make follow-up trackable",
        text: "Let staff search inquiries, track their status, and add notes.",
      },
    ],
    outcome: "A deployed product catalog with a working inquiry workflow.",
    liveUrl: "https://crunchify.vercel.app",
    githubUrl: "https://github.com/Lester0961/crunchify-trial",
    image: null,
  },
  {
    id: "rmc",
    name: "RMC Grade System",
    eyebrow: "Desktop foundations",
    description:
      "An academic student-record and grade-management prototype built with Windows Forms and SQL Server.",
    status: "Academic desktop prototype",
    role: "Grade-management interface and database contribution",
    stack: ["VB.NET", "WinForms", "SQL Server", "ADO.NET"],
    collaborators: [],
    context:
      "The project explores registrar workflows such as student records, grade posting, role access, and GWA calculation in a desktop application.",
    contribution:
      "I contributed to the schema, grade-management features, Windows Forms interface, and SQL Server integration.",
    decisions: [
      {
        title: "Structured records",
        text: "Connect student and grade data to persistent SQL Server records through ADO.NET.",
      },
      {
        title: "A practical desktop workflow",
        text: "Use Windows Forms screens for grade posting and calculation, with role-based access in the prototype.",
      },
    ],
    outcome:
      "An academic desktop prototype demonstrating grade-management and database foundations, with limitations documented in its repository.",
    githubUrl: "https://github.com/Lester0961/rmcgradesystem",
    image: null,
  },
  {
    id: "aurahub",
    name: "AuraHub",
    eyebrow: "Creative mobile work",
    description:
      "A Flutter music application exploring mood-adaptive visuals, playlists, and remote or offline playback.",
    status: "Flutter music project",
    role: "Mobile interface and playback experience",
    stack: ["Flutter", "Dart", "Firebase", "just_audio"],
    collaborators: [],
    context:
      "AuraHub explores a music interface whose atmosphere responds to the character of the playing track.",
    contribution:
      "I built the Flutter interface, playback experience, theme adaptation, and Firebase-connected application structure.",
    decisions: [
      {
        title: "Give playback a visual atmosphere",
        text: "Connect playback state with changing visual themes while keeping music controls available.",
      },
      {
        title: "Connect the listening experience",
        text: "Bring authentication, playlists, remote/offline playback, and download management into the mobile application structure.",
      },
    ],
    outcome:
      "A mobile music project connecting playback and mood-adaptive visual design, alongside Firebase-backed application features.",
    githubUrl: "https://github.com/Lester0961/AURA-HUB",
    image: null,
  },
];

export const capabilities = [
  {
    id: "interfaces",
    label: "Interfaces",
    summary:
      "Clear, responsive pages and reusable components shaped around the people using them.",
    tools: [
      "HTML / CSS",
      "JavaScript / TypeScript",
      "React",
      "Next.js",
      "Tailwind",
      "Flutter",
    ],
    projectIds: ["sisp", "srs", "plwm", "aurahub"],
  },
  {
    id: "ai-apis",
    label: "AI and APIs",
    summary:
      "Connect interfaces with services, data, and practical AI-assisted guidance, with SISP as the main example.",
    tools: [
      "NestJS",
      "FastAPI",
      "Go",
      "REST APIs",
      "PostgreSQL",
      "pgvector",
      "LLM APIs",
    ],
    projectIds: ["sisp", "srs", "vertica", "plwm"],
  },
  {
    id: "delivery",
    label: "Delivery",
    summary:
      "Take projects through version control, deployment, debugging, and documentation, supported by practical systems experience.",
    tools: [
      "Git / GitHub",
      "Vercel",
      "Render",
      "Vitest / Playwright",
      "SQL",
      "Documentation",
      "Troubleshooting",
    ],
    projectIds: ["sisp", "vertica", "plwm", "crunchify", "rmc"],
  },
];
