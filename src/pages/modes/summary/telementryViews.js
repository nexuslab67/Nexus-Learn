import { outcomeRegistry } from "./themeConfig";

export const renderModeTelemetry = (modeId, outcome, players, meta) => {
  const isVictory = outcome === "VICTORY";

  switch (modeId) {
    case "FLASH_CLASH":
      const flashGold = isVictory ? "#FFD700" : "#ba1a1a";
      const traceColor = isVictory ? "#F3FF00" : "#ff3333";
      return /*html*/ `
        <div class="col-span-12 md:col-span-8 glass-panel rounded-xl p-md flex flex-col bg-white/[0.01] border-white/5">
          <div class="flex justify-between items-center mb-md">
            <div>
              <h3 class="text-sm font-bold uppercase tracking-wide text-white">Performance Matrix</h3>
              <p class="text-xs text-on-primary-container/60">Velocity vs. Accuracy Metrics</p>
            </div>
            <div class="flex gap-md text-[11px]">
              <div class="flex items-center gap-1">
                <div class="w-2.5 h-2.5 rounded-full" style="background: ${flashGold};"></div>
                <span class="text-white/70">Top 10% Benchmark</span>
              </div>
              <div class="flex items-center gap-1">
                <div class="w-2.5 h-2.5 rounded-full animate-pulse" style="background: ${traceColor};"></div>
                <span class="text-white/70">Your Trace</span>
              </div>
            </div>
          </div>
          <div class="relative flex-grow h-[260px] border-l border-b border-white/10 mt-sm">
            <svg class="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
              <path d="M 0 260 Q 100 200, 300 100 T 600 20" fill="none" stroke="${flashGold}" stroke-dasharray="6 4" stroke-width="2"></path>
            </svg>
            <div class="absolute inset-0 p-lg">
              <div class="absolute top-[15%] left-[25%] w-3 h-3 rounded-full shadow-lg" style="background: ${traceColor}; border: 2px solid white;"></div>
              <div class="absolute top-[35%] left-[45%] w-2 h-2 rounded-full opacity-60" style="background: ${traceColor};"></div>
              <div class="absolute top-[65%] left-[75%] w-2 h-2 rounded-full opacity-40" style="background: ${traceColor};"></div>
            </div>
          </div>
        </div>
        <div class="col-span-12 md:col-span-4 flex flex-col gap-sm">
          <div class="glass-panel rounded-xl p-md border-l-4 ${isVictory ? 'border-secondary' : 'border-error'} bg-white/[0.01]">
            <span class="text-[10px] font-bold text-white/40 uppercase tracking-wider block mb-2">${isVictory ? 'Streak Milestone' : 'Recovery Roadmap'}</span>
            <div class="text-2xl font-black ${isVictory ? 'text-secondary-fixed' : 'text-error'}">${meta.maxMultiplier || '3x'} Max</div>
            <p class="text-xs text-on-primary-container/80 mt-1 leading-relaxed">
              ${isVictory ? 'Speed multipliers sustained effectively throughout tactical response loops.' : 'Critical performance degradation flagged in final 45 seconds. Fatigue observed.'}
            </p>
          </div>
        </div>
      `;

    case "BATTLE_ROYALE":
      return /*html*/ `
        <div class="col-span-12 flex flex-col gap-sm">
          <span class="text-xs font-bold text-white/40 uppercase tracking-widest px-1">Lobby Elimination Sequence</span>
          <div class="space-y-sm">
            ${players.map((p, idx) => {
        const isUserCard = p.isYou;
        return /*html*/ `
                <div class="glass-panel rounded-xl p-sm flex items-center justify-between transition-all border-white/5 ${isUserCard ? 'border-2 border-secondary-fixed/40 bg-secondary-container/5' : 'opacity-40 grayscale'}">
                  <div class="flex items-center gap-md">
                    <span class="text-lg font-black italic text-white/40 w-6">#${idx + 1}</span>
                    <div class="w-9 h-9 rounded-lg overflow-hidden border border-white/10">
                      <img class="w-full h-full object-cover" src="${p.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOXsyrGUWAKicf65RA_05EMhQK7FGCk5gfHzuZh4VFPD8yfVSGoUg9jkmN-CA8AFgYHR-NwdLk_Zfx_mAY872a5kf2SItDJM9XR9y9N9cYihWlVy65mUymnzJWRKyF2p-Wo3MR9xXMDdqdgp541ONvY0DVUnDh3CExpLeuT-5hs4QN99T4ddNzzgt6WJJ8Gquni30o3wuzF_xhfWYxv7plEApDBXDdPPBGC3EF0xOHlJEuqJXzs5VBqFNNisW_McRINQLAUHTAV3o'}" />
                    </div>
                    <div>
                      <span class="text-xs font-bold text-white ${isUserCard ? 'text-secondary-fixed' : ''}">${p.name}</span>
                      <span class="block text-[10px] uppercase font-semibold ${p.isEliminated ? 'text-error' : 'text-secondary'}">${p.isEliminated ? `Eliminated Round ${p.elimRound}` : 'Survived Match'}</span>
                    </div>
                  </div>
                  <div class="text-right text-xs font-mono text-white/60">${p.survivalTime || '00:00'}</div>
                </div>
              `;
      }).join("")}
          </div>
        </div>
      `;

    case "COOP":
      return /*html*/ `
        <div class="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-sm pt-2">
          <div class="glass-panel p-md rounded-xl border-t-2 border-[#10B981] bg-white/[0.01]">
            <span class="text-[10px] text-[#10B981] font-bold tracking-widest block mb-2">TEAM ALPHA PLACEMENT</span>
            <div class="space-y-sm">
              ${players.filter(p => p.team === 'Alpha').map(p => `
                <div class="flex justify-between text-xs py-1 border-b border-white/5">
                  <span class="text-white font-medium">${p.name}</span>
                  <span class="font-bold text-[#10B981]">${p.score} PTS</span>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="glass-panel p-md rounded-xl border-t-2 border-[#D946EF] bg-white/[0.01]">
            <span class="text-[10px] text-[#D946EF] font-bold tracking-widest block mb-2">TEAM BETA PLACEMENT</span>
            <div class="space-y-sm">
              ${players.filter(p => p.team === 'Beta').map(p => `
                <div class="flex justify-between text-xs py-1 border-b border-white/5">
                  <span class="text-white font-medium">${p.name}</span>
                  <span class="font-bold text-[#D946EF]">${p.score} PTS</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;

    case "BUZZER_MODE":
      return /*html*/ `
        <div class="col-span-12 flex flex-col gap-sm">
          <span class="text-xs font-bold text-white/40 uppercase tracking-widest">Reflex Latency Timeline</span>
          <div class="glass-panel rounded-xl p-md space-y-md bg-white/[0.01] border-white/5">
            ${players.slice(0, 3).map((p, i) => `
              <div class="flex items-center justify-between text-xs">
                <div class="flex items-center gap-sm">
                  <span class="font-black text-secondary-fixed">#${i + 1}</span>
                  <span class="text-white">${p.name}</span>
                </div>
                <div class="text-right">
                  <span class="font-mono font-bold text-white block">${p.latency || '0.35'}s</span>
                  <span class="text-[9px] text-white/40 uppercase font-bold">Avg Response</span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;

    case "PASS_THE_QUESTION":
      return /*html*/ `
        <div class="col-span-12 glass-panel rounded-xl p-md flex items-center justify-between bg-white/[0.01] border-white/5">
          <div class="flex items-center gap-md">
            <span class="material-symbols-outlined text-secondary-fixed text-3xl">local_fire_department</span>
            <div>
              <span class="text-xs font-bold text-white block">Capture Mitigations</span>
              <span class="text-[10px] text-white/40 uppercase">Passed Hot-Potatoes Defused Successfully</span>
            </div>
          </div>
          <div class="text-right">
            <span class="text-xl font-black text-secondary-fixed tabular-nums">${meta.defusedCount || '0'}</span>
            <span class="text-[9px] text-white/40 uppercase block font-bold">Defusions Cleared</span>
          </div>
        </div>
      `;

    case "SPRINT_1v1":
      // ⚔️ Clean, isolated 1v1 Sprint Duel Telemetry
      return /*html*/ `
        <div class="col-span-12 bg-primary-container/20 border border-white/5 rounded-xl p-md relative overflow-hidden">
          <div class="flex justify-between items-end mb-sm px-1">
            <div class="flex items-center gap-xs">
              <span class="material-symbols-outlined text-xs text-secondary-fixed animate-pulse">speed</span>
              <span class="font-bold text-[10px] tracking-widest text-secondary-fixed uppercase">1v1 Speed Duel Telemetry</span>
            </div>
            <div class="text-[9px] font-mono text-white/40">TRACK LAP DISTANCE: 100 UNITS</div>
          </div>
          
          <div class="relative w-full h-24 border-l border-r border-white/10 flex flex-col justify-around py-2 bg-black/20 rounded-lg overflow-hidden">
            ${players.slice(0, 2).map((p) => `
              <div class="relative w-full h-6 group">
                <div class="absolute inset-y-0 left-0 bg-white/[0.02] border-r-2 ${p.isYou ? (isVictory ? 'border-secondary bg-secondary/5' : 'border-error bg-error/5') : 'border-white/25'}" style="width: ${p.progress || '85'}%;"></div>
                <div class="absolute -translate-y-1/2 top-1/2 z-10 flex items-center gap-1.5 transition-all" style="left: ${p.progress || '85'}%;">
                  <div class="px-2 py-0.5 rounded text-[9px] font-black ${p.isYou ? (isVictory ? 'bg-secondary text-primary font-bold' : 'bg-error text-white') : 'bg-white/10 text-white/70'}">${p.name}</div>
                  <div class="w-6 h-6 rounded-full border ${p.isYou ? 'border-white' : 'border-white/10'} overflow-hidden bg-primary flex-shrink-0">
                    <img class="w-full h-full object-cover" src="${p.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1gRaQt-IgcGVg53l5l7CyjuZxpqrKNLdPEk904ILlxJ7HDErtdkHN6Q3LyEMlrrkF2al0NySw0np-PsRRtBq_gB98YYKIwvv44HjfdUo3bM8JQI237t8xhcro7gesAxsI3jr-Fjjr9yDh9CMv7Qy0nsFVcZjxUGQM4VDwUpU9aYt6hHXCBsFkoAKPOH4XgEz398g7pe51jIP8PCgUuOdzAAQDPGLC39rv3vLMkv-KKZdEtw9stmUE8WLGq5poXXx2VAmPPR9Ygek'}" />
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="flex justify-between mt-2 text-[9px] font-mono text-white/30 px-1">
            <span>GRID START</span>
            <span>CHECKERED FLAG 100%</span>
          </div>
        </div>

        <div class="col-span-12 grid grid-cols-1 sm:grid-cols-2 gap-sm pt-2">
          ${players.slice(0, 2).map((p) => /*html*/ `
            <div class="glass-panel p-md rounded-xl bg-white/[0.01] border-white/5 flex flex-col justify-between min-h-[140px] ${p.isYou ? (isVictory ? 'border-b-4 border-b-secondary' : 'border-b-4 border-b-error') : 'opacity-60'}">
              <div class="flex items-center gap-sm">
                <div class="w-10 h-10 rounded-full border ${p.isYou ? 'border-secondary-fixed' : 'border-white/10'} overflow-hidden bg-primary flex-shrink-0">
                  <img class="w-full h-full object-cover" src="${p.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1gRaQt-IgcGVg53l5l7CyjuZxpqrKNLdPEk904ILlxJ7HDErtdkHN6Q3LyEMlrrkF2al0NySw0np-PsRRtBq_gB98YYKIwvv44HjfdUo3bM8JQI237t8xhcro7gesAxsI3jr-Fjjr9yDh9CMv7Qy0nsFVcZjxUGQM4VDwUpU9aYt6hHXCBsFkoAKPOH4XgEz398g7pe51jIP8PCgUuOdzAAQDPGLC39rv3vLMkv-KKZdEtw9stmUE8WLGq5poXXx2VAmPPR9Ygek'}" />
                </div>
                <div>
                  <span class="text-xs font-black text-white block">${p.name} ${p.isYou ? '(YOU)' : 'RIVAL'}</span>
                  <span class="text-[10px] font-mono text-white/40 uppercase">Pace: ${p.pace || '1.2s/q'}</span>
                </div>
              </div>
              <div class="flex justify-between items-end mt-md pt-sm border-t border-white/5">
                <div>
                  <span class="text-[9px] uppercase font-bold text-white/30 block">Accuracy Split</span>
                  <span class="text-lg font-black font-mono text-white">${p.accuracy || '90'}%</span>
                </div>
                <div class="text-right">
                  <span class="text-[9px] uppercase font-bold text-white/30 block">Total Runtime</span>
                  <span class="text-lg font-black font-mono text-secondary-fixed-dim">${p.duration || '02:15.0'}</span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      `;

    case "SPRINT_GRAND_PRIX":
      // 🏎️ Clean, isolated Grand Prix Multi-Lane Tracking Layout
      return /*html*/ `
        <div class="col-span-12 bg-primary-container/20 border border-white/5 rounded-xl p-md relative overflow-hidden">
          <div class="flex justify-between items-end mb-sm px-1">
            <div class="flex items-center gap-xs">
              <span class="material-symbols-outlined text-xs text-secondary-fixed animate-pulse">speed</span>
              <span class="font-bold text-[10px] tracking-widest text-secondary-fixed uppercase">Grand Prix Telemetry Splits</span>
            </div>
            <div class="text-[9px] font-mono text-white/40">TRACK LAP DISTANCE: 100 UNITS</div>
          </div>
          
          <div class="relative w-full h-32 border-l border-r border-white/10 flex flex-col justify-around py-2 bg-black/20 rounded-lg overflow-hidden">
            ${players.slice(0, 3).map((p) => `
              <div class="relative w-full h-6 group">
                <div class="absolute inset-y-0 left-0 bg-white/[0.02] border-r-2 ${p.isYou ? (isVictory ? 'border-secondary bg-secondary/5' : 'border-error bg-error/5') : 'border-white/25'}" style="width: ${p.progress || '85'}%;"></div>
                <div class="absolute -translate-y-1/2 top-1/2 z-10 flex items-center gap-1.5 transition-all" style="left: ${p.progress || '85'}%;">
                  <div class="px-2 py-0.5 rounded text-[9px] font-black ${p.isYou ? (isVictory ? 'bg-secondary text-primary font-bold' : 'bg-error text-white') : 'bg-white/10 text-white/70'}">${p.name}</div>
                  <div class="w-6 h-6 rounded-full border ${p.isYou ? 'border-white' : 'border-white/10'} overflow-hidden bg-primary flex-shrink-0">
                    <img class="w-full h-full object-cover" src="${p.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1gRaQt-IgcGVg53l5l7CyjuZxpqrKNLdPEk904ILlxJ7HDErtdkHN6Q3LyEMlrrkF2al0NySw0np-PsRRtBq_gB98YYKIwvv44HjfdUo3bM8JQI237t8xhcro7gesAxsI3jr-Fjjr9yDh9CMv7Qy0nsFVcZjxUGQM4VDwUpU9aYt6hHXCBsFkoAKPOH4XgEz398g7pe51jIP8PCgUuOdzAAQDPGLC39rv3vLMkv-KKZdEtw9stmUE8WLGq5poXXx2VAmPPR9Ygek'}" />
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="flex justify-between mt-2 text-[9px] font-mono text-white/30 px-1">
            <span>GRID START</span>
            <span>CHECKERED FLAG 100%</span>
          </div>
        </div>

        <div class="col-span-12 bg-primary-container/20 border border-white/5 rounded-xl overflow-hidden flex flex-col mt-sm">
          <div class="p-3 border-b border-white/5 bg-black/20 flex justify-between items-center">
            <h3 class="text-[10px] font-black tracking-widest text-white uppercase">Final Race Standings Table</h3>
            <span class="text-[9px] text-white/40 font-mono">SORTED BY: LAP TIMESTAMPS</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="text-[10px] text-white/40 uppercase font-black bg-white/[0.02] border-b border-white/5">
                <tr>
                  <th class="p-3">Rank</th>
                  <th class="p-3">Racer Profile</th>
                  <th class="p-3">Race Duration</th>
                  <th class="p-3">Avg. Pace</th>
                  <th class="p-3">Accuracy Split</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5 font-medium text-white/80">
                ${players.map((p, idx) => `
                  <tr class="hover:bg-white/[0.02] transition-colors ${p.isYou ? 'bg-white/[0.01]' : ''}">
                    <td class="p-3 font-black ${p.isYou ? (isVictory ? 'text-secondary' : 'text-error') : 'text-white/40'}">#${idx + 1}</td>
                    <td class="p-3 font-bold text-white">${p.name} ${p.isYou ? '<span class="text-[9px] opacity-50 ml-1">(YOU)</span>' : ''}</td>
                    <td class="p-3 font-mono text-secondary-fixed-dim">${p.duration || '02:14.5'}</td>
                    <td class="p-3 font-mono">${p.pace || '1.2s/q'}</td>
                    <td class="p-3 font-mono font-bold">${p.accuracy || '94'}%</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

    default:
      return `<div class="col-span-12 text-center text-xs text-white/40 italic py-6">Standard performance telemetry logged.</div>`;
  }
};