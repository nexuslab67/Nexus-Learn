// Active tracking handles to clean up background cycles and mouse interaction overlays on layout changes
let activeSprintTimerId = null;
let activeTagSpawnerId = null;

/**
 * 🧱 LAYOUT SUB-COMPONENTS
 */
export const SprintHeader = (isGrandPrix, subjectLabel) => /*html*/ `
  <header class="flex justify-between items-center w-full px-md md:px-lg py-sm sticky top-0 z-50 bg-primary border-b border-primary-container shadow-md shadow-primary/20 h-16 select-none">
    <div class="flex items-center gap-md">
      <span class="text-xl md:text-h3 font-black text-secondary-fixed dark:text-secondary-fixed-dim tracking-tighter">Nexus Learn</span>
      <div class="hidden md:flex gap-md ml-lg">
      ${subjectLabel} ${isGrandPrix ? "Grand Prix" : "Sprint Duel"}
      </div>
    </div>
    <div class="flex items-center gap-md md:gap-lg">
      <div class="flex items-center gap-xs bg-primary-container px-3 py-1.5 rounded-full border border-secondary/20">
        <span class="material-symbols-outlined text-secondary-fixed text-[18px]">military_tech</span>
        <span class="font-label-sm text-xs text-secondary-fixed font-bold">8,420 ELO</span>
      </div>
      <div class="flex items-center gap-md">
        <div class="w-8 h-8 rounded-full border-2 border-secondary-fixed overflow-hidden flex-shrink-0">
          <img class="w-full h-full object-cover" alt="User Headshot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOXsyrGUWAKicf65RA_05EMhQK7FGCk5gfHzuZh4VFPD8yfVSGoUg9jkmN-CA8AFgYHR-NwdLk_Zfx_mAY872a5kf2SItDJM9XR9y9N9cYihWlVy65mUymnzJWRKyF2p-Wo3MR9xXMDdqdgp541ONvY0DVUnDh3CExpLeuT-5hs4QN99T4ddNzzgt6WJJ8Gquni30o3wuzF_xhfWYxv7plEApDBXDdPPBGC3EF0xOHlJEuqJXzs5VBqFNNisW_McRINQLAUHTAV3o" />
        </div>
      </div>
    </div>
  </header>
`;

/**
 * 🎮 UNIFIED MAIN CONTROLLER
 */
export const renderSprintPage = async (target, subjectId = "computer_science", modeId = "sprint_1v1") => {
  // Terminate any danging background interval runners cleanly before rendering
  if (activeSprintTimerId) clearInterval(activeSprintTimerId);
  if (activeTagSpawnerId) clearInterval(activeTagSpawnerId);
  activeSprintTimerId = null;
  activeTagSpawnerId = null;

  const isGrandPrix = modeId.toLowerCase().includes("grand_prix");
  const subjectLabel = subjectId.toUpperCase().replace("_", " ");

  // Dynamic initialization array parameters matching user counts
  const racers = isGrandPrix 
    ? [
        { name: "YOU (P1)", progress: 62, isYou: true, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1gRaQt-IgcGVg53l5l7CyjuZxpqrKNLdPEk904ILlxJ7HDErtdkHN6Q3LyEMlrrkF2al0NySw0np-PsRRtBq_gB98YYKIwvv44HjfdUo3bM8JQI237t8xhcro7gesAxsI3jr-Fjjr9yDh9CMv7Qy0nsFVcZjxUGQM4VDwUpU9aYt6hHXCBsFkoAKPOH4XgEz398g7pe51jIP8PCgUuOdzAAQDPGLC39rv3vLMkv-KKZdEtw9stmUE8WLGq5poXXx2VAmPPR9Ygek", borderColor: "border-secondary-fixed shadow-[0_0_15px_rgba(0,218,243,0.5)]" },
        { name: "Archon_X", progress: 45, isYou: false, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5Ko2d5r1PYx_iG4_D2ibK3WetY_55fJ9E6lVNsoUyLTCsbOhxgINFaAZStPG6PfBF2Ooh_VAK0ImWBip-VIa8Hbo5NSQVpo6BGdRRp05xKiTOpGV9Zo3IVXQl_UGbOEY_25TsguCF0BGlaC2L6SfjStfWujjDBs8le8Wmi9tQ3JPqcLA8Da9Lry0a6ibSp8pDZXig-Dy2-E9uAKeYO7lm0N13s5oL6xC8xANpPotE57TCfXEufkfrihUwgVBos-cQ-KFe5KyX2Oc", borderColor: "border-outline-variant opacity-60" },
        { name: "VoidWalker", progress: 30, isYou: false, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYK-k_3kddkbF6AWzYrVIEg1ra5WCnym6lqOhQnW5cW5hWuihF-YQ1n7jRggFBjvspiEvSRm6h7XwGyrLvXR0nRP4jR273ic3mOKr9jAG5aITMCKXbMUBUSv1CR06u-GnR-23EZvc4FK0GUO1iQc5SpPHhbwoTNq0KazoftI9nNIaePAl4FmD4SEFu0O9GPfv0roQGv-aX3a213Hph88Gb80Fia2huRhP-yKapt7giW4Ow59t8XMkbldt-XdkUnYPgxHWt5yQ9VRY", borderColor: "border-outline-variant opacity-40" },
        { name: "Neon_Racer", progress: 52, isYou: false, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfa5UW89vkfGWEExmLWuapiJ25k1wF3TWAerG1Vx0D3oCwHVDNwFp3S_X8vz2O857UxYKg_v_R5vOoMTZ9kvvLiqm_jsSsjEcT8tIw7ENHWpjU222M3LvtFEGABnS6yNzyfNBHO7bAIjP08ROCe1b-m4zywE0CAX0rWxS5WY2MtOurQnc09eV2dIeMIDv3x4i9bSJAO2XLih_eAuKvf4YmL9Eprpre-XaGKY3ra_aMH8019A2gFlUZ29fvAeF6yaMyU05pqxQEgfE0", borderColor: "border-outline-variant opacity-60" }
      ]
    : [
        { name: "YOU (P1)", progress: 60, isYou: true, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1gRaQt-IgcGVg53l5l7CyjuZxpqrKNLdPEk904ILlxJ7HDErtdkHN6Q3LyEMlrrkF2al0NySw0np-PsRRtBq_gB98YYKIwvv44HjfdUo3bM8JQI237t8xhcro7gesAxsI3jr-Fjjr9yDh9CMv7Qy0nsFVcZjxUGQM4VDwUpU9aYt6hHXCBsFkoAKPOH4XgEz398g7pe51jIP8PCgUuOdzAAQDPGLC39rv3vLMkv-KKZdEtw9stmUE8WLGq5poXXx2VAmPPR9Ygek", borderColor: "border-secondary-fixed shadow-[0_0_15px_rgba(0,218,243,0.5)]" },
        { name: "Rival_X", progress: 45, isYou: false, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5Ko2d5r1PYx_iG4_D2ibK3WetY_55fJ9E6lVNsoUyLTCsbOhxgINFaAZStPG6PfBF2Ooh_VAK0ImWBip-VIa8Hbo5NSQVpo6BGdRRp05xKiTOpGV9Zo3IVXQl_UGbOEY_25TsguCF0BGlaC2L6SfjStfWujjDBs8le8Wmi9tQ3JPqcLA8Da9Lry0a6ibSp8pDZXig-Dy2-E9uAKeYO7lm0N13s5oL6xC8xANpPotE57TCfXEufkfrihUwgVBos-cQ-KFe5KyX2Oc", borderColor: "border-outline-variant opacity-60" }
      ];

  // Inject structural configuration parameters
  target.innerHTML = /*html*/ `
    <div class="bg-primary text-on-primary-container min-h-screen relative w-full flex flex-col">
      
      ${SprintHeader(isGrandPrix, subjectLabel)}
      
      <main class="flex-grow relative w-full flex flex-col items-center justify-center p-sm sm:p-md md:p-gutter pb-32 min-w-0">
        
        <div class="w-full max-w-4xl z-10">
          <div class="glass-panel p-md md:p-xl rounded-xl shadow-2xl relative overflow-hidden bg-white/[0.01]">
            <div class="scanline"></div>
            
            <div class="flex justify-between items-start gap-md mb-md md:mb-lg">
              <div class="min-w-0">
                <span class="text-[10px] md:text-label-sm font-bold text-secondary-fixed uppercase tracking-widest bg-secondary/10 px-3 py-1 rounded-full border border-secondary/30">
                  ${isGrandPrix ? "GRAND PRIX GRID" : "1v1 SPEED DUEL"} • Question 07 / 10
                </span>
                <h2 class="text-sm sm:text-base md:text-h2 text-white font-bold mt-md max-w-2xl leading-tight tracking-tight">
                  Which algorithmic complexity best describes a Binary Search operation on a sorted array?
                </h2>
              </div>
              
              <div class="text-right flex-shrink-0">
                <div class="text-xl md:text-h3 font-black text-secondary-container tabular-nums tracking-tighter" id="sprint-ticker">12.4s</div>
                <div class="text-[9px] md:text-label-sm font-medium text-on-primary-container/80 tracking-wide">Time Elapsed</div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-sm md:gap-md mt-lg md:mt-xl">
              <button class="sprint-opt-btn flex items-center gap-sm md:gap-md p-sm md:p-md rounded-lg border border-white/10 bg-white/[0.01] hover:bg-secondary/10 hover:border-secondary transition-all group text-left cursor-pointer min-h-[56px]">
                <span class="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded bg-primary-container font-black text-xs md:text-sm text-on-primary-container group-hover:bg-secondary group-hover:text-on-secondary flex-shrink-0 transition-colors">A</span>
                <span class="text-xs md:text-body-md text-white/90 font-medium leading-tight">O(n) - Linear Time</span>
              </button>

              <button class="sprint-opt-btn flex items-center gap-sm md:gap-md p-sm md:p-md rounded-lg border border-secondary bg-secondary/10 hover:bg-secondary/20 transition-all group text-left cursor-pointer relative overflow-hidden min-h-[56px]">
                <span class="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded bg-secondary font-black text-xs md:text-sm text-on-secondary flex-shrink-0">B</span>
                <span class="text-xs md:text-body-md text-white font-semibold leading-tight">O(log n) - Logarithmic Time</span>
                <div class="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                  <span class="material-symbols-outlined text-secondary-fixed text-base md:text-lg">bolt</span>
                </div>
              </button>

              <button class="sprint-opt-btn flex items-center gap-sm md:gap-md p-sm md:p-md rounded-lg border border-white/10 bg-white/[0.01] hover:bg-secondary/10 hover:border-secondary transition-all group text-left cursor-pointer min-h-[56px]">
                <span class="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded bg-primary-container font-black text-xs md:text-sm text-on-primary-container group-hover:bg-secondary group-hover:text-on-secondary flex-shrink-0 transition-colors">C</span>
                <span class="text-xs md:text-body-md text-white/90 font-medium leading-tight">O(n log n) - Quasilinear Time</span>
              </button>

              <button class="sprint-opt-btn flex items-center gap-sm md:gap-md p-sm md:p-md rounded-lg border border-white/10 bg-white/[0.01] hover:bg-secondary/10 hover:border-secondary transition-all group text-left cursor-pointer min-h-[56px]">
                <span class="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded bg-primary-container font-black text-xs md:text-sm text-on-primary-container group-hover:bg-secondary group-hover:text-on-secondary flex-shrink-0 transition-colors">D</span>
                <span class="text-xs md:text-body-md text-white/90 font-medium leading-tight">O(1) - Constant Time</span>
              </button>
            </div>

          </div>
        </div>

        <div class="absolute inset-0 pointer-events-none z-20" id="velocity-container"></div>
      </main>

      <div class="w-full bg-primary-container border-t border-white/10 sticky bottom-8 left-0 right-0 z-30 pb-md md:pb-lg select-none">
        <div class="max-w-6xl mx-auto px-sm md:px-lg pt-sm md:pt-md">
          <div class="flex justify-between items-end mb-xs md:mb-sm px-2">
            <div class="flex items-center gap-xs">
              <span class="material-symbols-outlined text-secondary-fixed animate-pulse text-base md:text-lg">speed</span>
              <span class="text-[10px] md:text-label-sm font-black text-secondary-fixed tracking-widest uppercase">${isGrandPrix ? 'Live Grid Progress Track' : 'Live Progress Duel Track'}</span>
            </div>
            <div class="flex gap-md md:gap-lg text-right">
              <div class="flex flex-col items-end">
                <span class="text-[10px] md:text-label-sm text-on-primary-container/60 font-semibold leading-none">Top Speed</span>
                <span class="text-xs md:text-button text-white font-black mt-0.5 leading-none">1.2s/q</span>
              </div>
              <div class="flex flex-col items-end">
                <span class="text-[10px] md:text-label-sm text-on-primary-container/60 font-semibold leading-none">Accuracy</span>
                <span class="text-xs md:text-button text-secondary-fixed font-black mt-0.5 leading-none">94%</span>
              </div>
            </div>
          </div>
          
          <div class="relative h-20 md:h-24 race-track-gradient rounded-xl border border-white/5 flex flex-col justify-center px-4 md:px-lg overflow-hidden">
            <div class="absolute left-4 right-4 h-px bg-white/10 top-1/2 -translate-y-1/2 pointer-events-none"></div>
            
            <div class="flex justify-between w-full absolute left-0 px-4 md:px-lg top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
              <div class="w-px h-3 bg-white/40"></div>
              <div class="w-px h-3 bg-white/40"></div>
              <div class="w-px h-3 bg-white/40"></div>
              <div class="w-px h-3 bg-white/40"></div>
              <div class="w-px h-3 bg-white/40"></div>
              <div class="w-px h-5 bg-secondary-fixed scale-110"></div>
              <div class="w-px h-3 bg-white/40"></div>
              <div class="w-px h-3 bg-white/40"></div>
              <div class="w-px h-3 bg-white/40"></div>
            </div>
            
            <div class="relative w-full h-full overflow-hidden">
              ${racers.map(r => /*html*/`
                <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-1000 ease-in-out" style="left: ${r.progress}%;">
                  <div class="${r.isYou ? 'w-10 h-10 md:w-12 md:h-12' : 'w-7 h-7 md:w-8 md:h-8'} rounded-full border-2 ${r.borderColor} bg-primary-container p-0.5 overflow-hidden flex-shrink-0">
                    <img class="w-full h-full rounded-full object-cover" alt="Racer Portrait" src="${r.avatar}" />
                  </div>
                  <span class="text-[9px] font-black tracking-tight ${r.isYou ? 'text-secondary-fixed font-bold' : 'text-white/60'} mt-0.5 whitespace-nowrap">${r.name}</span>
                </div>
              `).join("")}
            </div>
          </div>

        </div>
      </div>

      <footer class="flex justify-center items-center h-8 px-md overflow-hidden bg-tertiary-container border-t border-white/5 fixed bottom-0 w-full z-40 select-none pointer-events-none">
        <div class="flex items-center gap-md md:gap-xl animate-pulse text-[10px] uppercase tracking-widest text-white/40 font-medium">
          <span class="text-secondary-fixed">© 2026 Nexus Learn Global Match Activity: [LIVE TICKER]</span>
          <span class="hidden sm:flex items-center gap-xs text-white/50">
            <span class="w-1.5 h-1.5 rounded-full bg-secondary-fixed shadow-[0_0_5px_rgba(0,218,243,1)]"></span>
            Global Logs: User 'Kael' just cleared Level 5 Sprint Arena Track
          </span>
          <span class="hidden md:inline">Arena Status: High Speed Load Normal</span>
        </div>
      </footer>

    </div>
  `;

  // 🧮 Interactive DOM Reference Nodes Layer
  const container = target.querySelector("#velocity-container");
  const tickerNode = target.querySelector("#sprint-ticker");
  const labelsPool = ["+25 pts", "SPEED BOOST", "STREAK x3", "PERFECT"];

  // Spawns premium particle tags randomly across the dashboard background track parameters
  const spawnVelocityTag = () => {
    if (!container) return;
    const tag = document.createElement("div");
    tag.className = "velocity-tag absolute px-3 py-1 rounded-full bg-secondary-container/20 border border-secondary-container/30 text-secondary-fixed-dim font-bold text-[11px] pointer-events-none z-50 flex items-center gap-1 transition-all duration-500 transform translate-y-0 opacity-100";

    const randomX = 25 + Math.random() * 50; 
    const randomY = 35 + Math.random() * 35; 
    const textLabel = labelsPool[Math.floor(Math.random() * labelsPool.length)];

    tag.style.left = `${randomX}%`;
    tag.style.top = `${randomY}%`;
    tag.innerHTML = `<span class="material-symbols-outlined text-xs">bolt</span> ${textLabel}`;

    container.appendChild(tag);
    
    // Animation float offset transition path closure
    setTimeout(() => {
      tag.classList.add("-translate-y-4", "opacity-0");
      setTimeout(() => tag.remove(), 500);
    }, 1000);
  };

  // Run automatic background tag generator
  activeTagSpawnerId = setInterval(spawnVelocityTag, 3000);

  // Micro-interactions: Handle selection click bounds scale shrink transitions
  target.querySelectorAll(".sprint-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.style.transform = "scale(0.96)";
      setTimeout(() => { btn.style.transform = "none"; }, 100);
      spawnVelocityTag(); // Spawn bonus execution feedback particle instantly
    });
  });

  // ⏱️ Run Continuously Counting Running Up Match Timer
  let elapsedSeconds = 12.4;
  activeSprintTimerId = setInterval(() => {
    elapsedSeconds += 0.1;
    if (tickerNode) {
      tickerNode.innerText = `${elapsedSeconds.toFixed(1)}s`;
    }
  }, 100);
};