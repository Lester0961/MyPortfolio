import { media } from "./media";

export const experience = [
  {
    id: "freelance",
    period: "October 2025 - Present",
    title: "Freelance Web Systems Developer",
    organization: "Independent Projects",
    description:
      "Building responsive web systems from interface work through database-backed workflows, API integration, and deployment.",
    highlights: [
      "Connect interfaces with authentication, APIs, and persistent data.",
      "Work with LLM APIs, RAG, semantic retrieval, and multiple model providers.",
      "Use AI-assisted workflows for planning, implementation, debugging, and documentation.",
    ],
  },
  {
    id: "plwm",
    period: "January 2026 - Present",
    title: "Volunteer Frontend Developer",
    organization: "PLWM Manila Central Church",
    description:
      "Developing and maintaining responsive, role-based interfaces for a private church management system.",
    highlights: [
      "Build pages, forms, navigation, and reusable frontend components.",
      "Support API integration, debugging, testing, and documentation.",
      "Coordinate with the team on updates and deployment of the live system.",
    ],
  },
  {
    id: "pcplay",
    period: "July - September 2026",
    title: "Tech Sales and Marketing Intern",
    organization: "PCPLAY Build Computer Trading",
    description:
      "Supported PC-build and component inquiries, combining technical recommendations with clear customer communication.",
    highlights: [
      "Helped with product listings and promotional materials.",
      "Organized inventory and product information in Microsoft Excel.",
    ],
  },
];

export const education = [
  {
    id: "rmc",
    period: "Expected December 2026",
    title: "Bachelor of Science in Computer Science",
    organization: "Regis Marie College",
    description:
      "Transferred from STI for third- and fourth-year trimester studies. SISP is our BSCS thesis project, with graduation expected in December 2026.",
  },
  {
    id: "sti",
    period: "2023 - 2025",
    title: "Computer Science studies",
    organization: "STI College",
    description:
      "Attended first and second year before transferring to Regis Marie College to continue the same degree journey.",
  },
];

export const certification = {
  title: "TESDA National Certificate II",
  subtitle: "Computer Systems Servicing",
  issued: "May 30, 2023",
  expires: "May 29, 2028",
  image: {
    ...media.certificate,
    alt: "TESDA National Certificate II in Computer Systems Servicing",
  },
};
