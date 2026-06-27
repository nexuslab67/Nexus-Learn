export const outcomeRegistry = {
  VICTORY: {
    badgeText: "MATCH VICTORY",
    glowClass: "border-secondary-fixed bg-secondary-container/10 shadow-[0_0_30px_rgba(0,227,253,0.15)]",
    textClass: "text-secondary-fixed dark:text-secondary-fixed-dim tracking-[0.2em]",
    bgGradient: "from-[#070b0d] via-[#001021] to-[#000a1e]",
    icon: "emoji_events"
  },
  DEFEAT: {
    badgeText: "SYSTEM TERMINATED",
    glowClass: "border-error/30 bg-error-container/5 shadow-[0_0_30px_rgba(186,26,26,0.15)]",
    textClass: "text-error tracking-[0.2em]",
    bgGradient: "from-[#000d1a] via-[#1a0003] to-[#070b0d]",
    icon: "skull"
  },
  DRAW: {
    badgeText: "SUDDEN DEATH DRAW",
    glowClass: "border-white/10 bg-white/5",
    textClass: "text-outline-variant tracking-[0.2em]",
    bgGradient: "from-[#070b0d] via-[#1e2224] to-[#070b0d]",
    icon: "balance"
  }
};