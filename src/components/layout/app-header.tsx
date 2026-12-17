"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";

import { getNavTitle } from "@/components/layout/nav";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

// usePathname is runtime data, so it lives in its own Suspense boundary.
function HeaderTitle() {
  const pathname = usePathname();
  return <p className="text-sm font-medium">{getNavTitle(pathname)}</p>;
}

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-4" />
      <Suspense fallback={null}>
        <HeaderTitle />
      </Suspense>
    </header>
  );
}
