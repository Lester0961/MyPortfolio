import publicResumeUrl from "../../assets/resume/John_Lester_Dematera_Resume_Public.pdf?url";

export const resumeUrl = publicResumeUrl;

export const socialLinks = [
  { id: "github", label: "GitHub", href: "https://github.com/Lester0961" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/johnlester21/",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/itslester.20",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/lestor_1.10.26/",
  },
  {
    id: "jobstreet",
    label: "JobStreet",
    href: "https://ph.jobstreet.com/profiles/johnlester-dematera-Lp1xH53T9z",
  },
  { id: "paypal", label: "PayPal", href: "https://paypal.me/itslester09" },
];

export const professionalLinks = socialLinks.filter((link) =>
  ["github", "linkedin"].includes(link.id),
);

export const secondaryLinks = socialLinks.filter((link) =>
  ["facebook", "instagram", "jobstreet", "paypal"].includes(link.id),
);
