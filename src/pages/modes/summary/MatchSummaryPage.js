import { outcomeRegistry } from "./themeConfig.js";
import { renderModeTelemetry } from "./telementryViews.js";

export const renderMatchSummaryPage = async (target, payload) => {
  const theme = outcomeRegistry[payload.outcome] || outcomeRegistry.DRAW;
  const isVictory = payload.outcome === "VICTORY";

  target.innerHTML = /*html*/ `
    <div class="bg-primary text-on-primary-container min-h-screen max-h-screen relative w-full flex flex-col overflow-y-auto bg-gradient-to-br ${theme.bgGradient} select-none antialiased">
      
      <header class="h-16 flex items-center justify-between px-md md:px-lg border-b border-white/5 bg-[#000814]/40 backdrop-blur-md sticky top-0 z-50">
        <span class="text-lg font-black tracking-tighter text-white">ACADEMY ARENA BATTLE LABS</span>
        <span class="bg-white/5 px-3 py-1 rounded text-[10px] font-black text-on-primary-container uppercase tracking-widest">${payload.modeId.replace("_", " ")}</span>
      </header>

      <main class="flex-grow max-w-5xl w-full mx-auto p-sm sm:p-md md:p-lg space-y-md md:space-y-gutter pb-32 min-w-0">
        
        <section class="glass-panel rounded-xl p-md md:p-xl border-2 ${theme.glowClass} text-center space-y-1 relative overflow-hidden">
          <div class="text-[10px] font-black text-white/30 uppercase tracking-[0.25em]">Session Diagnostic Evaluation</div>
          <div class="flex items-center justify-center gap-xs">
            <span class="material-symbols-outlined text-xl md:text-2xl ${theme.textClass}">${theme.icon}</span>
            <h1 class="text-2xl sm:text-4xl font-black uppercase ${theme.textClass}">${payload.outcome}</h1>
          </div>
          
          <div class="inline-flex items-center gap-xs mt-3 px-md py-1 bg-black/40 rounded-full border border-white/10">
            <span class="text-[10px] text-white/50 font-bold uppercase tracking-wider">ELO POSITION DELTA:</span>
            <span class="text-xs font-black tabular-nums ${payload.userEloChange.includes('+') ? 'text-secondary-fixed' : 'text-error'}">${payload.userEloChange}</span>
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-12 gap-sm md:gap-md items-start">
          
          <div class="md:col-span-4 flex flex-col gap-sm order-1 md:order-2">
            <div class="glass-panel p-md rounded-xl bg-white/[0.01] border-white/5 flex items-center justify-between">
              <div>
                <span class="text-[10px] font-bold text-white/40 uppercase tracking-wide block">Performance Score</span>
                <span class="text-2xl font-black text-white tracking-tight tabular-nums">${payload.finalScore.toLocaleString()}</span>
              </div>
              <span class="material-symbols-outlined text-white/20 text-3xl">military_tech</span>
            </div>
            
            <div class="glass-panel p-md rounded-xl bg-white/[0.01] border-white/5 flex items-center justify-between">
              <div>
                <span class="text-[10px] font-bold text-white/40 uppercase tracking-wide block">Match Rank Tier</span>
                <span class="text-lg font-black tracking-wider ${isVictory ? 'text-secondary-fixed' : 'text-white/70'}">${isVictory ? 'S-TIER CADET' : 'B-TIER EVAL'}</span>
              </div>
              <span class="material-symbols-outlined text-white/20 text-2xl">workspace_premium</span>
            </div>
          </div>

          <div class="md:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-sm md:gap-md order-2 md:order-1">
            ${renderModeTelemetry(payload.modeId, payload.outcome, payload.players, payload.meta)}
          </div>

        </section>

      </main>

      <footer class="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-sm bg-primary/80 backdrop-blur-xl border border-white/10 p-2 rounded-full shadow-2xl shadow-black/80 w-auto">
        <button id="summary-rematch-btn" class="flex items-center gap-1.5 px-md py-2.5 rounded-full ${isVictory ? 'bg-secondary-container text-on-secondary-container' : 'bg-error text-white shadow-md shadow-error/20'} font-black text-xs cursor-pointer hover:scale-105 active:scale-95 transition-all">
          <span class="material-symbols-outlined text-sm">replay</span>
          REMATCH REQUEST
        </button>
        <button id="summary-exit-lobby-btn" class="flex items-center gap-1.5 px-md py-2.5 rounded-full bg-white/5 text-white/80 border border-white/10 font-bold text-xs cursor-pointer hover:bg-white/10 active:scale-95 transition-all">
          <span class="material-symbols-outlined text-sm">logout</span>
          LEAVE HUB
        </button>
      </footer>

    </div>
  `;

  // Bind active dynamic execution control routing selectors safely
  target.querySelector("#summary-exit-lobby-btn")?.addEventListener("click", () => {
    window.location.hash = "/battle-hub";
  });

  target.querySelector("#summary-rematch-btn")?.addEventListener("click", () => {
    console.log("Rematch initialized for mode room chain:", payload.modeId);
  });
};