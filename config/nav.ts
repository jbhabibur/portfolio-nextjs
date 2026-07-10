// config/nav.ts

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "_hello", href: "/" },
  { label: "_about-me", href: "/about" },
  { label: "_projects", href: "/projects" },
  { label: "_skills", href: "/skills" },
];

export const contactItem: NavItem = {
  label: "_contact-me",
  href: "/contact",
};
