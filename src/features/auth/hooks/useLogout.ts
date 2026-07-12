"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { clearAuthenticatedBrowserSession } from "@/src/lib/api/auth";
import { resetClientCache } from "@/src/lib/client-cache";
import { useSocket } from "@/src/lib/socket/useSocket";

export function useLogout() {
  const router = useRouter();
  const { disconnect } = useSocket();

  return useCallback(() => {
    disconnect();
    clearAuthenticatedBrowserSession();
    resetClientCache();
    router.replace("/login");
  }, [disconnect, router]);
}
