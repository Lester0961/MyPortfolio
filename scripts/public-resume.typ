// Public resume: no street address, phone number, or references.
// Build: typst compile --root . scripts/public-resume.typ assets/resume/John_Lester_Dematera_Resume_Public.pdf
#set document(title: "John Lester Dematera - Resume", author: "John Lester Dematera")
#set page(paper: "us-letter", margin: (x: 0.6in, y: 0.5in))
#set text(font: "Calibri", size: 10pt)
#set par(leading: 0.52em, spacing: 0.55em)
#show heading: it => block(above: 0.85em, below: 0.5em, text(size: 10.5pt, it.body))
#let role(title, org, period) = block(above: 0.6em, below: 0.4em)[*#title* #h(1fr) #period \ #emph(org)]

#text(size: 20pt, weight: "bold")[John Lester Dematera]

Web Systems Developer | IT & Technical Support \
Las Piñas, Philippines | #link("mailto:johnlesterdmtr.dev@gmail.com")[johnlesterdmtr.dev\@gmail.com] \
#link("https://github.com/Lester0961")[github.com/Lester0961] | #link("https://www.linkedin.com/in/johnlester21/")[linkedin.com/in/johnlester21] | #link("https://lester0961.vercel.app")[lester0961.vercel.app]

= Profile
Computer Science student and TESDA NC II holder with freelance and hands-on experience in web system development, technical sales, customer support, documentation, PC assembly, and troubleshooting. Builds and deploys database-backed applications and uses AI-assisted development workflows across modern frontend, backend, cloud, and LLM technologies.

= Experience
#role[Freelance Web Systems Developer][Independent Projects][Oct 2025 - Present]
Build and deploy responsive web systems with database-backed workflows, authentication, API integration, and cloud deployment. Practical work with LLM APIs, RAG, semantic retrieval, and multiple model providers.

#role[Volunteer Full Stack Engineer][PLWM - Manila Central Church][Mar 2026 - Present]
Design, develop, deploy, and maintain the church management and attendance platform end to end. Build role-based administration, member records, offline-capable event check-in, QR codes, and downloadable PowerPoint reports.

#role[Tech Sales and Marketing Intern][PCPLAY Build Computer Trading][Jul 2026 - Sep 2026]
Supported PC-build and component inquiries, customer communication, technical recommendations, product listings, promotional materials, and inventory organization in Excel.

= Selected projects
*PLWM-MCC Church Management and Attendance System.* Member records, events, ministry content, giving workflows, attendance check-in, member portal, and status site. Next.js, React, TypeScript, Node.js, Go, Supabase/PostgreSQL.

*SISP Student Information and Services Portal.* Shared BSCS thesis with Raynan S. Abuck and Jiro James Simon. Academic portal with ARIA advisory chatbot, role-based workflows, document requests, and grades. Next.js, NestJS, FastAPI, PostgreSQL/pgvector.

*Crunchify Wholesale Website (trial project).* Product catalog with wholesale and media inquiry forms, email notifications, and a staff inbox with search, status tracking, and notes. Next.js, TypeScript, Tailwind CSS, PostgreSQL.

*Vertica Residences (academic project).* Condominium discovery and property management with unit browsing, 3D building views, and resident, admin, security, and maintenance portals. Next.js, React, TypeScript, Three.js, Supabase/PostgreSQL.

*Scholarship Recommendation System (academic team project).* Explains each match using eligibility rules and weighted criteria, with student, provider, and administrator workspaces. Next.js, Express, Prisma, Supabase/PostgreSQL.

*AuraHub.* Flutter music application with mood-adaptive visuals, authentication, playlists, and remote/offline playback. Dart, Flutter, Firebase.

= Education
*Regis Marie College* #h(1fr) Expected Mar 2027 \
Bachelor of Science in Computer Science

*STI College* #h(1fr) 2023 - 2025 \
Computer Science studies before transfer to Regis Marie College

= Certification
*TESDA National Certificate II in Computer Systems Servicing.* Issued May 2023; valid until May 2028.

= Skills
*Technical:* HTML/CSS, Tailwind CSS, JavaScript/TypeScript, React/Next.js, Three.js, Node.js/Express/NestJS, Python/FastAPI, Go, SQL/PostgreSQL/MySQL, Supabase, Firebase, Prisma, Vitest/Playwright, Git/GitHub, Vercel/Render, Dart/Flutter, VB.NET

*AI/LLM:* AI-assisted development, prompt and workflow design, LLM API integration, RAG, semantic retrieval, and multi-provider model workflows

*General and hardware:* Communication, technical sales, customer support, documentation, Microsoft Excel, PC assembly, computer installation and configuration, basic networking, and troubleshooting
