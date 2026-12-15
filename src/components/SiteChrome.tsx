"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface SiteChromeProps {
  navbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

export default function SiteChrome({ navbar, footer, children }: SiteChromeProps) {
  const pathname = usePathname();

  if (pathname === "/login") {
    return <>{children}</>;
  }

  return (
    <>
      {navbar}
      {children}
      {footer}
    </>
  );
}
