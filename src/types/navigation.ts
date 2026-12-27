export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  title: string;
  links: readonly NavLink[];
}
