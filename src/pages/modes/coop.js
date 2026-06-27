// Active tracking reference variables to completely prevent dangling intervals
let activeCoopMainTimerId = null;
let activeCoopStealTimerId = null;

/**
 * 🧱 LAYOUT SUB-COMPONENTS
 */
export const CoopHeader = (userElo) => /*html*/ `
  <header class="flex justify-between items-center w-full px-md md:px-lg py-sm sticky top-0 z-50 bg-primary border-b border-primary-container shadow-md shadow-primary/20 h-16 select-none">
    <div class="flex items-center gap-md">
      <span class="text-xl md:text-h3 font-black text-secondary-fixed dark:text-secondary-fixed-dim tracking-tighter">
        Nexus Learn
      </span>
      <div class="hidden sm:block h-6 w-[1px] bg-outline-variant/30 ml-md"></div>
      <div class="hidden sm:flex gap-md ml-md">
        <span class="text-secondary-fixed border-b-2 border-secondary-fixed pb-1 font-label-sm cursor-pointer">Battle Hub</span>
        <span class="text-on-primary-container/70 font-label-sm hover:text-secondary-fixed transition-colors duration-200 cursor-pointer">Live Arena</span>
      </div>
    </div>
    <div class="flex items-center gap-md md:gap-lg">
      <div class="flex items-center gap-sm bg-primary-container/50 px-md py-xs rounded-full border border-white/5">
        <span class="material-symbols-outlined text-secondary-fixed-dim text-[18px] md:text-[20px]">military_tech</span>
        <span class="font-label-sm text-secondary-fixed text-xs md:text-sm">${userElo} ELO</span>
      </div>
      <div class="flex items-center gap-sm">
        <div class="w-8 h-8 rounded-full overflow-hidden border border-secondary-fixed/30">
          <img class="w-full h-full object-cover" alt="User Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeH1LK9E4l2Ptis6XVaKQtOmqmFrZemc0Mugr-8QROAkZzMcsp6Jd0kXQ6cwc2WibPu_-L_aA_YXsnG7pVxTJge-pkqufFZ3FccS3ze06JNZSlx9kkK0ggjj7IJgOW9dTK4hVuAwrTtOdMhalK0V6p3TB1ba0UKGBOPjGuDP-lN4PQGD_FX0w58PjF_6NsiqAvYZXMILcmN0gGQtVeUHshaxvdeVdXcbKSYhqujS1di5XldHmv0tTFZlSJz9NNKl4paFv0oljDYN4" />
        </div>
        <span class="hidden md:inline font-label-sm text-on-primary text-xs font-semibold">Arch-Mage</span>
      </div>
    </div>
  </header>
`;

/**
 * 🎮 MAIN PAGE CONTROLLER
 */
export const renderCoopPage = async (target, subjectId = "physics") => {
  // Clear any existing active background interval loops instantly
  if (activeCoopMainTimerId) clearInterval(activeCoopMainTimerId);
  if (activeCoopStealTimerId) clearInterval(activeCoopStealTimerId);
  activeCoopMainTimerId = null;
  activeCoopStealTimerId = null;

  // Active state data configurations mock schema
  const matchState = {
    userElo: "8,450",
    teamAlpha: {
      name: "Team Alpha",
      score: 14250,
      players: [
        { name: "Xeno_Master", label: "LVL 48 Hacker", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDttwNEXh-Lm_egRv645uKV9pOWJGO-wcjI1zJSXanJ5aMDNfuBB-n4pQjdy6sNQQzo0DImP3ykir89ZKD-cvB5zWirJQrIwlWo4LN3TmwWqwh7zeX8a4FTiZv8m-4lMpjD2pL11zol-PzEfbh_bEorSmg4oE6l0FB9Ewh_U5KbL154qcW0lmGqTeMP7o3AdNrqSd9n3JwcLN04xbv71aOy9qUMmsgKM54cfktHJl3cyvFfRsYcUmH8Q7HjEMoV3Hbpwliw_UmDm2w" },
        { name: "Neural_Link", label: "LVL 42 Architect", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1o4lQPUOwPNB46NozEPnMYJujrDAoFZ-BAQ-g5sXx40yVoa5SqXqZd0EewHMDl12vtcqRSOhzUgALZwKqw4BWK1KZdMDWk4PUt-mfk-e-6YqUw26GmMtG3HDMBOvnM0le6ABfed_C1FIGSDl5JFS8m47rjoQqPwJqht0lh8s76zlNG0hWMr4poeR8eodBxdtEfDWs-ca__zxy80xbRUp0xBz4EZUvXn_s8shHxBfGUX90-_jsAWW5qYjOpvOPkI6m50M8FQuDmHc" }
      ]
    },
    teamBeta: {
      name: "Team Beta",
      score: 12800,
      players: [
        { name: "Void_Walker", label: "LVL 45 Infiltrator", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNRFL6VdrSp_BMeVkGWBSh2PDcFje9RWnCjBV3O5_FIVJhLsyCJQ4ODUxdulQ8oxno6nwGiw5D_tigH_tBwFGdnq_9m1fRbmwGGj8ia3rMj63Z92RWYce6aePe9_Jawr6OTSOntRMpPa-pDPi755eaNiO4ggD5y5fN2Gl9KcZrmkwQMaQLCUz1KiQLol4CR_aA9lDlvBv-xwQTEP4j63QvT5GtcNipTk4FWtNYBAFo3H7bn-c1EUEjCVzWD0QjvcJMLO87CEO9ZNc" },
        { name: "Ghost_Pxl", label: "LVL 39 Phantom", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDicsauqT0V0VUzm35VI3TLTyMW8MDdXdCpnmAVMuV4-LX2FPhgwrXiplltKRYOgBynVtEfrVGHIGpGVd_FLaRSHZlDY87EJDuYc_0PAkkqLO-7im3B_wJV7A42_BWh_VHTlXUtYV45f2r-5TnAfrG3-UQojgSLG6HGcVKVsJjsPR-R2tH9Vanyv4TX5N99FnVkRHrZVMPNXezayCRdltL1Q9RMSfdJdbqculBGq6kCV-cgxI-APYMmXKM_0PGIvccxcRzXBxu5JXU" }
      ]
    }
  };

  // Inject optimized responsive HTML structure layout
  target.innerHTML = /*html*/ `
    <div class="mesh-bg text-on-surface min-h-screen relative w-full flex flex-col overflow-x-hidden">
      
      ${CoopHeader(matchState.userElo)}
      
      <main class="flex-1 flex flex-col lg:flex-row p-sm md:p-gutter gap-sm md:gap-gutter relative pb-20 overflow-y-auto">
        
        <section class="w-full lg:w-1/4 flex flex-col gap-md md:gap-lg glass-panel p-md md:p-lg rounded-xl glow-emerald order-2 lg:order-1 flex-shrink-0 h-fit lg:h-full">
          <div class="flex flex-col gap-xs">
            <h2 class="text-xl md:text-h2 text-emerald-400 font-black tracking-tighter uppercase leading-none">${matchState.teamAlpha.name}</h2>
            <div class="flex items-end gap-xs mt-1">
              <span class="text-2xl md:text-h1 font-bold text-white leading-none">${matchState.teamAlpha.score.toLocaleString()}</span>
              <span class="text-emerald-400 font-bold text-xs uppercase mb-0.5">PTS</span>
            </div>
          </div>
          <div class="flex flex-row lg:flex-col gap-sm md:gap-md w-full overflow-x-auto lg:overflow-x-visible">
            ${matchState.teamAlpha.players.map(p => /*html*/`
              <div class="p-sm md:p-md rounded-lg bg-white/[0.02] border border-emerald-500/20 flex items-center gap-sm md:gap-md flex-1 lg:flex-initial min-w-[200px] lg:min-w-0">
                <div class="relative flex-shrink-0">
                  <div class="w-12 h-12 md:w-16 md:h-16 rounded-xl overflow-hidden border-2 border-emerald-500">
                    <img class="w-full h-full object-cover" alt="Alpha Profile" src="${p.avatar}" />
                  </div>
                  <div class="absolute -bottom-2 -right-2 bg-emerald-500 text-[#020617] px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider">READY</div>
                </div>
                <div class="min-w-0">
                  <div class="font-bold text-xs md:text-sm text-white truncate">${p.name}</div>
                  <div class="text-emerald-400/80 text-[10px] md:text-label-sm font-medium truncate">${p.label}</div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mt-auto hidden lg:block">
            <div class="text-[10px] text-emerald-400/50 font-bold tracking-widest mb-xs">STREAK</div>
            <div class="flex gap-xs">
              <div class="h-1.5 flex-1 bg-emerald-500 rounded-full"></div>
              <div class="h-1.5 flex-1 bg-emerald-500 rounded-full"></div>
              <div class="h-1.5 flex-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
              <div class="h-1.5 flex-1 bg-white/10 rounded-full"></div>
              <div class="h-1.5 flex-1 bg-white/10 rounded-full"></div>
            </div>
          </div>
        </section>

        <section class="flex-1 flex flex-col relative z-10 order-1 lg:order-2 h-fit lg:h-full min-w-0">
          <div class="flex-1 flex flex-col glass-panel rounded-xl overflow-hidden relative border-none bg-white/[0.01]">
            <div class="p-md md:p-lg bg-white/5 border-b border-white/10 flex justify-between items-center gap-md">
              <div class="flex items-center gap-xs md:gap-md min-w-0">
                <span class="material-symbols-outlined text-secondary-fixed flex-shrink-0 text-base md:text-lg">psychology</span>
                <span class="text-xs md:text-button text-white font-medium tracking-wide uppercase truncate">Quantum Mechanics // Module 4</span>
              </div>
              <div class="flex items-center gap-sm flex-shrink-0">
                <span class="hidden sm:inline text-white/40 font-bold text-[11px] tracking-wider uppercase">DIFFICULTY:</span>
                <span class="px-2.5 py-0.5 bg-error/20 text-error rounded-full text-[10px] md:text-label-sm font-black border border-error/30 tracking-wide uppercase">ELITE</span>
              </div>
            </div>
            
            <div class="p-md md:p-xl flex flex-col gap-md md:gap-xl flex-1 justify-center max-w-3xl mx-auto w-full">
              <div class="space-y-1 md:space-y-2">
                <span class="text-secondary-fixed-dim font-bold text-[10px] md:text-label-sm uppercase tracking-[0.2em]">Active Query</span>
                <h1 class="text-sm sm:text-base md:text-h2 text-white font-bold leading-tight tracking-tight">
                  Which principle states that it is impossible to simultaneously know the exact position and momentum of a subatomic particle?
                </h1>
              </div>
              
              <div class="grid grid-cols-1 gap-sm md:gap-md">
                <button class="coop-opt-btn group relative flex items-center p-sm md:p-lg rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left cursor-pointer min-h-[56px]">
                  <span class="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-white/10 text-white font-bold mr-sm md:mr-md group-hover:bg-secondary-fixed group-hover:text-primary flex-shrink-0 transition-colors text-xs md:text-sm">A</span>
                  <span class="font-medium text-xs md:text-body-lg text-white/80 leading-tight">Schrödinger's Cat Paradox</span>
                </button>
                <button class="coop-opt-btn group relative flex items-center p-sm md:p-lg rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left cursor-pointer min-h-[56px]">
                  <span class="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-white/10 text-white font-bold mr-sm md:mr-md group-hover:bg-secondary-fixed group-hover:text-primary flex-shrink-0 transition-colors text-xs md:text-sm">B</span>
                  <span class="font-medium text-xs md:text-body-lg text-white/80 leading-tight">Pauli Exclusion Principle</span>
                </button>
                <button class="coop-opt-btn group relative flex items-center p-sm md:p-lg rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left cursor-pointer min-h-[56px]">
                  <span class="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-white/10 text-white font-bold mr-sm md:mr-md group-hover:bg-secondary-fixed group-hover:text-primary flex-shrink-0 transition-colors text-xs md:text-sm">C</span>
                  <span class="font-medium text-xs md:text-body-lg text-white/80 leading-tight">Heisenberg Uncertainty Principle</span>
                </button>
                <button class="coop-opt-btn group relative flex items-center p-sm md:p-lg rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left cursor-pointer min-h-[56px]">
                  <span class="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-white/10 text-white font-bold mr-sm md:mr-md group-hover:bg-secondary-fixed group-hover:text-primary flex-shrink-0 transition-colors text-xs md:text-sm">D</span>
                  <span class="font-medium text-xs md:text-body-lg text-white/80 leading-tight">Quantum Superposition State</span>
                </button>
              </div>
            </div>
            
            <div class="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-sm">
              <div class="w-full bg-orange-600/95 backdrop-blur-xl border-y-4 border-orange-400 animate-warning py-md md:py-xl flex flex-col items-center pointer-events-auto transform -rotate-1 shadow-2xl shadow-black">
                <div class="flex items-center gap-sm md:gap-lg mb-2 text-center">
                  <span class="material-symbols-outlined text-white text-2xl md:text-[48px] animate-pulse">warning</span>
                  <h2 class="text-base sm:text-xl md:text-h1 text-white font-black italic tracking-tighter uppercase leading-none">Team Alpha Failed!</h2>
                  <span class="material-symbols-outlined text-white text-2xl md:text-[48px] animate-pulse">warning</span>
                </div>
                <div class="flex items-center gap-sm md:gap-md">
                  <span class="text-xs md:text-h3 font-bold text-white/90 uppercase tracking-wide">TEAM BETA HAS</span>
                  <div class="bg-black/50 px-md py-1 md:py-sm rounded-lg border-2 border-white/20">
                    <span class="text-base md:text-h1 font-black text-white tracking-tight tabular-nums" id="countdown">08<span class="text-orange-300 text-xs md:text-base font-bold">s</span></span>
                  </div>
                  <span class="text-xs md:text-h3 font-bold text-white/90 uppercase tracking-wide">TO STEAL!</span>
                </div>
              </div>
            </div>
            
          </div>
        </section>

        <section class="w-full lg:w-1/4 flex flex-col gap-md md:gap-lg glass-panel p-md md:p-lg rounded-xl glow-magenta text-right order-3 flex-shrink-0 h-fit lg:h-full">
          <div class="flex flex-col gap-xs">
            <h2 class="text-xl md:text-h2 text-[#d946ef] font-black tracking-tighter uppercase leading-none">${matchState.teamBeta.name}</h2>
            <div class="flex items-end justify-end gap-xs mt-1">
              <span class="text-emerald-400 font-bold text-xs uppercase mb-0.5 text-[#d946ef]">PTS</span>
              <span class="text-2xl md:text-h1 font-bold text-white leading-none">${matchState.teamBeta.score.toLocaleString()}</span>
            </div>
          </div>
          <div class="flex flex-row lg:flex-col gap-sm md:gap-md w-full overflow-x-auto lg:overflow-x-visible">
            ${matchState.teamBeta.players.map(p => /*html*/`
              <div class="p-sm md:p-md rounded-lg bg-white/[0.02] border border-magenta-500/20 flex flex-row-reverse items-center gap-sm md:gap-md flex-1 lg:flex-initial min-w-[200px] lg:min-w-0 text-right">
                <div class="relative flex-shrink-0">
                  <div class="w-12 h-12 md:w-16 md:h-16 rounded-xl overflow-hidden border-2 border-[#d946ef]">
                    <img class="w-full h-full object-cover" alt="Beta Profile" src="${p.avatar}" />
                  </div>
                  <div class="absolute -bottom-2 -left-2 bg-[#d946ef] text-white px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase">STEALING</div>
                </div>
                <div class="min-w-0 pr-xs">
                  <div class="font-bold text-xs md:text-sm text-white truncate">${p.name}</div>
                  <div class="text-[#d946ef]/80 text-[10px] md:text-label-sm font-medium truncate">${p.label}</div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mt-auto hidden lg:block">
            <div class="text-[10px] text-[#d946ef]/50 font-bold tracking-widest mb-xs">STREAK</div>
            <div class="flex gap-xs flex-row-reverse">
              <div class="h-1.5 flex-1 bg-[#d946ef] rounded-full"></div>
              <div class="h-1.5 flex-1 bg-[#d946ef] rounded-full"></div>
              <div class="h-1.5 flex-1 bg-white/10 rounded-full"></div>
              <div class="h-1.5 flex-1 bg-white/10 rounded-full"></div>
              <div class="h-1.5 flex-1 bg-white/10 rounded-full"></div>
            </div>
          </div>
        </section>

      </main>

      <footer class="fixed bottom-0 left-0 right-0 h-8 px-md overflow-hidden bg-tertiary-container border-t border-secondary/20 flex justify-center items-center z-40 select-none pointer-events-none">
        <div class="flex gap-lg items-center text-[10px] uppercase tracking-widest text-white/40">
          <span class="text-secondary-fixed">© 2026 Nexus Learn Global Match Activity: [LIVE TICKER]</span>
          <div class="hidden sm:flex gap-md font-semibold">
            <span class="hover:text-secondary-container">Global Logs</span>
            <span class="hover:text-secondary-container">Arena Status</span>
          </div>
        </div>
      </footer>

    </div>
  `;

  // ⏱️ Run Steal Ticker Count Down Loop (Counting DOWN safely)
  let stealSecondsLeft = 8;
  const stealTimerEl = target.querySelector("#countdown");

  activeCoopStealTimerId = setInterval(() => {
    stealSecondsLeft--;
    if (stealSecondsLeft >= 0) {
      if (stealTimerEl) {
        stealTimerEl.innerHTML = `0${stealSecondsLeft}<span class="text-orange-300 text-xs md:text-base font-bold">s</span>`;
      }
    } else {
      clearInterval(activeCoopStealTimerId);
      activeCoopStealTimerId = null;
      if (stealTimerEl) {
        stealTimerEl.innerHTML = `<span class="text-error">00</span><span class="text-orange-300 text-xs md:text-base font-bold">s</span>`;
      }
    }
  }, 1000);

  // Add click ripple shrink micro-interactions to choice answer vectors natively
  target.querySelectorAll(".coop-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.style.transform = "scale(0.97)";
      setTimeout(() => { btn.style.transform = "none"; }, 100);
    });
  });
};