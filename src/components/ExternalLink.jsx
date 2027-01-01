import { ArrowUpRight } from "@phosphor-icons/react";

export function ExternalLink({
  href,
  children,
  className = "pf-text-link",
  ...props
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
