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
    period: "March 2026 - Present",
    title: "Volunteer Full Stack Engineer",
    organization: "PLWM Manila Central Church",
    description:
      "Designing, developing, deploying, and maintaining the church management and attendance platform from end to end.",
    highlights: [
      "Cover frontend, backend APIs, database, authentication, testing, and documentation.",
      "Build role-based administration, member records, and offline-capable event check-in.",
      "Add QR codes and downloadable PowerPoint reports for church staff and members.",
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
    period: "Expected March 2027",
    title: "Bachelor of Science in Computer Science",
    organization: "Regis Marie College",
    description:
      "Transferred from STI for third- and fourth-year trimester studies. SISP is our BSCS thesis project, with graduation expected in March 2027.",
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
