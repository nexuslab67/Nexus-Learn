"use client";

import { useEffect, useState } from "react";
import type { ArenaMatch, ArenaMode } from "@/src/types/arena";
import { getStoredArenaMatchReady } from "../../match-storage";

export function useStoredArenaMatch(expectedMode?: ArenaMode) {
  const [match, setMatch] = useState<ArenaMatch | null>(null);

  useEffect(() => {
    const storedMatch = getStoredArenaMatchReady();

    setMatch(
      storedMatch && (!expectedMode || storedMatch.mode === expectedMode)
        ? storedMatch
        : null,
    );
  }, [expectedMode]);

  return match;
}
