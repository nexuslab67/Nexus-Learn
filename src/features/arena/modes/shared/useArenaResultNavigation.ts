"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { storeArenaMatchResult } from "../../match-storage";
import type { ArenaMatchResultPayload } from "../../types";

export function useArenaResultNavigation() {
  const router = useRouter();

  return useCallback(
    (payload: ArenaMatchResultPayload) => {
      storeArenaMatchResult(payload);
      router.push("/arena/results");
    },
    [router],
  );
}
