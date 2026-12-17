"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

/** Reads and writes filters in the URL query string. Callers need a <Suspense> boundary. */
export function useUrlFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const replace = useCallback(
    (params: URLSearchParams) => {
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [router, pathname],
  );

  const get = (key: string) => searchParams.get(key) ?? "";

  const set = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    // An empty value means "no filter", so drop the key.
    if (value) params.set(key, value);
    else params.delete(key);
    replace(params);
  };

  const clear = () => replace(new URLSearchParams());

  return { get, set, clear, hasFilters: searchParams.size > 0 };
}
