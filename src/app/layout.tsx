import type { ReactNode } from "react";

type RootLayoutProps = {
  children: ReactNode;
};

/** Root pass-through — `<html>` / `<body>` live in `[locale]/layout`. */
export default function RootLayout({ children }: RootLayoutProps) {
  return children;
}
