import {
  RiBankCardLine,
  RiDashboardLine,
  RiGroupLine,
  RiPriceTag3Line,
  RiRepeatLine,
  type RemixiconComponentType,
} from "@remixicon/react";

export type NavItem = {
  title: string;
  href: string;
  icon: RemixiconComponentType;
};

export const navItems: NavItem[] = [
  { title: "Dashboard", href: "/", icon: RiDashboardLine },
  { title: "Subscriptions", href: "/subscriptions", icon: RiRepeatLine },
  { title: "Customers", href: "/customers", icon: RiGroupLine },
  { title: "Payments", href: "/payments", icon: RiBankCardLine },
  { title: "Plans", href: "/plans", icon: RiPriceTag3Line },
];

export function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getNavTitle(pathname: string) {
  return navItems.find((item) => isNavActive(pathname, item.href))?.title ?? "Paytrack";
}
