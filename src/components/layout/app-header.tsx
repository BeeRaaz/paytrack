"use client";

import { usePathname } from "next/navigation";

import { getNavTitle } from "@/components/layout/nav";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-4" />
      <p className="text-sm font-medium">{getNavTitle(pathname)}</p>
    </header>
  );
}
