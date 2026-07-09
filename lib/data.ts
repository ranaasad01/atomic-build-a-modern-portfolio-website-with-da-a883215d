export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export const primaryCTA = {
  label: "Download Resume",
  href: "/resume",
};

export const brand = {
  name: "Ajwa Asif",
  initials: "AA",
  title: "Business Analyst & Project Manager",
  tagline: "Bridging strategy and execution across AI, Data, and Capital Markets.",
  email: "ajwaasif@example.com",
  linkedin: "https://linkedin.com/in/ajwaasif",
};
