"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

type ShellNavProps = {
  className?: string;
};

function isActive(pathname: string, href: "/" | "/seats"): boolean {
  if (href === "/") {
    return pathname === "/" || pathname === "";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function ShellNav({ className = "" }: ShellNavProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  const items: { href: "/" | "/seats"; label: string }[] = [
    { href: "/", label: t("overview") },
    { href: "/seats", label: t("seats") },
  ];

  return (
    <nav
      className={[
        "inline-flex items-center gap-1 border border-white/10 bg-[var(--field)]/70 p-1",
        className,
      ].join(" ")}
      aria-label={t("label")}
    >
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={[
              "min-h-9 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)]",
              active
                ? "bg-[var(--dinamo-blue)] text-white"
                : "text-white/55 hover:bg-white/[0.05] hover:text-white",
            ].join(" ")}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
