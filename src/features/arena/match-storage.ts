"use client";

import type { ArenaMatch } from "@/src/types/arena";
import { ARENA_MATCH_READY_KEY, ARENA_MATCH_RESULT_KEY } from "./constants";
import type { ArenaMatchResultPayload } from "./types";

function isBrowser() {
  return typeof window !== "undefined";
}

const ARENA_MODES = [
  "FLASH_CLASH",
  "SPRINT_DUEL",
  "SPRINT_GRAND_PRIX",
  "BATTLE_ROYALE",
] as const;

function readJson<TValue>(key: string) {
  if (!isBrowser()) {
    return null;
  }

  const rawValue = window.sessionStorage.getItem(key);
  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue) as TValue;
  } catch {
    window.sessionStorage.removeItem(key);
    return null;
  }
}

function isStoredArenaMatch(value: unknown): value is ArenaMatch {
  if (!value || typeof value !== "object") {
    return false;
  }

  const match = value as Partial<ArenaMatch>;

  return (
    typeof match.roomId === "string" &&
    ARENA_MODES.some((mode) => mode === match.mode) &&
    Array.isArray(match.players)
  );
}

export function storeArenaMatchReady(match: ArenaMatch) {
  if (!isBrowser()) {
    return;
  }

  window.sessionStorage.setItem(ARENA_MATCH_READY_KEY, JSON.stringify(match));
}

export function getStoredArenaMatchReady() {
  const match = readJson<unknown>(ARENA_MATCH_READY_KEY);

  if (!isStoredArenaMatch(match)) {
    return null;
  }

  return match;
}

export function storeArenaMatchResult(result: ArenaMatchResultPayload) {
  if (!isBrowser()) {
    return;
  }

  window.sessionStorage.setItem(ARENA_MATCH_RESULT_KEY, JSON.stringify(result));
}

export function getStoredArenaMatchResult() {
  return readJson<ArenaMatchResultPayload>(ARENA_MATCH_RESULT_KEY);
}
