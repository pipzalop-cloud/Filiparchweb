export interface NavItem {
  /** Chave para ir buscar o label a dict.nav */
  key: "home" | "work" | "notes" | "about" | "contact" | "cv";
  /** Path canónico (sem prefixo de locale) */
  path: string;
}

export const navItems: NavItem[] = [
  { key: "home", path: "/" },
  { key: "work", path: "/work" },
  { key: "notes", path: "/notes" },
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
  { key: "cv", path: "/cv" },
];
