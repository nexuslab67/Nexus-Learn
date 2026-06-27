// Active tracking reference pointer to safely eliminate dangling clock timers on view changes
let activeRoyaleTimerId = null;

/**
 * 🧱 LAYOUT SUB-COMPONENTS
 */
export const BattleRoyaleHeader = () => /*html*/ `
  <header class="flex justify-between items-center w-full px-md md:px-lg py-sm sticky top-0 z-50 bg-[#000814]/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40 h-16">
    <div class="flex items-center gap-md">
      <div class="text-xl md:text-h3 font-black text-secondary-fixed tracking-tighter neon-text-cyan select-none">
        Nexus Learn
      </div>
    </div>
    <div class="flex items-center gap-sm">
      <span class="px-sm py-0.5 bg-error-container/30 border border-error/20 text-error text-[10px] font-bold rounded uppercase tracking-widest animate-pulse">
        SURVIVAL ARENA ACTIVE
      </span>
    </div>
  </header>
`;

export const PlayerSurvivalCard = (player) => {
  if (player.isEliminated) {
    return /*html*/ `
      <div class="relative bg-black/40 grayscale opacity-30 rounded-xl p-sm md:p-md border border-white/5 flex items-center gap-md select-none overflow-hidden h-[72px]">
        <div class="absolute inset-0 flex items-center justify-center z-10 bg-[#070b0d]/50">
          <div class="px-md py-xs font-black text-sm md:text-base text-error border border-error/30 bg-black/80 rounded uppercase tracking-wider rotate-[-4deg] shadow-lg shadow-black/80">
            ELIMINATED
          </div>
        </div>
        <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-white/5 overflow-hidden">
          <img class="w-full h-full object-cover" alt="Eliminated Player" src="${player.avatar}" />
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-button text-xs md:text-button text-white/60 truncate">${player.name}</div>
          <div class="text-[10px] text-error/60 font-semibold uppercase tracking-tight mt-1">Defeated Round ${player.roundDefeated || 1}</div>
        </div>
        <div class="text-right">
          <div class="font-h3 text-sm md:text-base text-white/20">${player.score}</div>
        </div>
      </div>
    `;
  }

  // Generate interactive life metric heart indicator nodes
  let heartsHtml = "";
  const maxLives = 5;
  for (let i = 0; i < maxLives; i++) {
    if (i < player.lives) {
      heartsHtml += `<span class="material-symbols-outlined text-error text-sm md:text-[18px] neon-text-red" style="font-variation-settings: 'FILL' 1">favorite</span>`;
    } else {
      heartsHtml += `<span class="material-symbols-outlined text-white/10 text-sm md:text-[18px]">favorite</span>`;
    }
  }

  return /*html*/ `
    <div class="glass-panel rounded-xl p-sm md:p-md ${player.isYou ? 'border-l-4 border-secondary bg-secondary-container/10' : 'border border-white/5'} flex items-center gap-md transition-all hover:translate-x-1 duration-200 h-[72px]">
      <div class="relative">
        <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary-container overflow-hidden ${player.isYou ? 'ring-2 ring-secondary ring-offset-2 ring-offset-background' : 'border border-white/10'}">
          <img class="w-full h-full object-cover" alt="Player Portrait" src="${player.avatar}" />
        </div>
        ${player.isYou ? `
          <div class="absolute -top-2 -left-2 bg-secondary text-on-secondary text-[9px] font-bold px-1 rounded shadow-sm scale-90">
            YOU
          </div>
        ` : ""}
      </div>
      <div class="flex-1 min-w-0">
        <div class="font-button text-xs md:text-button text-white truncate font-medium">${player.name}</div>
        <div class="flex gap-[2px] mt-1 overflow-hidden">${heartsHtml}</div>
      </div>
      <div class="text-right flex flex-col justify-center">
        <div class="font-h3 text-sm md:text-base text-secondary font-bold">${player.score.toLocaleString()}</div>
        <div class="text-[9px] text-on-surface-variant font-medium tracking-wider uppercase">PTS</div>
      </div>
    </div>
  `;
};

/**
 * 🎮 MAIN PAGE CONTROLLER
 */
export const renderBattleRoyale = async (target, subjectId = "chemistry") => {
  // Clear any existing operational countdown cycles cleanly
  if (activeRoyaleTimerId) {
    clearInterval(activeRoyaleTimerId);
    activeRoyaleTimerId = null;
  }

  // Active board roster list data arrays mock schema
  const lobbyPlayers = [
    { name: "Alex_Cipher", isYou: true, isEliminated: false, lives: 5, score: 4820, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-IbcMiHFGq_wkyibuRUJGruoQZJwctaT9xbcV1pv8Wd2XjNU2EkVdF584BPli8A0sg2hjoDxxszb6Aapjm3fsVgasxs5JHWGHccqviJL6SHxr0K5lA9-yukP5voZ8gxsscMBsY6jdR3YodWbTncVyOtNfYJlnQFjxwXs--yafSysrA2IpUAS22-OiVlZnQiZ5H3ROZbpjdplSfL5gU5FofwSsIAt-_hcPtoabKsQ5n_F-E7eYS_M7BbUum157X4dWaUdCEtRcCJ8" },
    { name: "Vector_Zero", isYou: false, isEliminated: false, lives: 3, score: 4110, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuADEmEX4_SJec576gl7A6zVj5AYZz93FHslDURN3XX2NMlwFHQusjKWIkkbQXpSNtTyp2gZYpimmyvrOg5yVWDt4MH4QkaUT7kdCrIwjrqmyhqQnXjZJZfZEyuj_Y3CuxiYK15v2jBEExec3GsevH1GyLBRPk_mDJlIejKWkFdny5d9C_hX_0lYrUsWqsWIgy1ezrURfX53DL-CSMD4jB9oGUCVNSk2Zqxvj5SHDjHu5PDAvzsX_UFoHsU3WF9ZamPH9ru8DY88HNo" },
    { name: "Void_Scholar", isYou: false, isEliminated: true, lives: 0, score: 1240, roundDefeated: 4, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMxE9k_UY3qpMByEKaFmxV27oHEwI40zzvRHOjmWq1oFU_4ePnVOKAowhxdupOacUc_WhZMeUA3MWgz0SB5leYexzP55NuTHkVHr_1dqUC6HJeV_tJQYrsMONzmCdonNqtxPCOo4KHnc3yP8FwDvbfeIhcg9f_TwBxmhJWU2fSrTKO8isGOuKfRPLEzTNgMYCbB8SETDQ-GKTVE2Li_b6OrPMapXCZ6KwBOoLPVS3g7fJChFpreQJXtISIH8O4NGOjUIcByZM_8z8" },
    { name: "Kinetica_88", isYou: false, isEliminated: false, lives: 4, score: 3890, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCe4LS6PXurE1-MM4PXL3j9KxUiDxJ5JpmypESP10Svf2VNh1wPYgDIjRPKD5YUF_-k3t2c0H857-LQdcqp8fMac53QvigqylbT4fTm7meQwctU4Cjo_PG1R1Na_ZK6YWpdF6G99x73-Y81PWOkvSzyPO0FCT9suOHZrkMyf8A3prAO5V1jWDY_uMqTA2RWWJBXTGgb8P0vDOL_-As2vRgxpqKK7swgXJ2Z1SSpnVLWeMJw7spqizB_GYXNnB0mBzNCqNg_92bVJTg" }
  ];

  const aliveCount = lobbyPlayers.filter(p => !p.isEliminated).length;
  const totalCount = lobbyPlayers.length;

  // Render the core layout structure interface pipeline shell
  target.innerHTML = /*html*/ `
    <div class="bg-primary text-on-primary min-h-screen relative w-full flex flex-col overflow-x-hidden">
      
      ${BattleRoyaleHeader()}
      
      <div class="w-full flex flex-grow relative">
        
        <main class="w-full lg:mr-80 min-h-screen p-sm sm:p-md md:p-gutter pb-24 transition-all">
          <div class="max-w-4xl mx-auto space-y-md md:space-y-gutter">
            
            <section class="glass-panel rounded-xl p-md md:p-xl relative overflow-hidden shadow-2xl border border-white/10 bg-[#001427]/40 backdrop-blur-md">
              <div class="absolute top-0 left-0 w-1.5 h-full bg-secondary shadow-[0_0_10px_#00e3fd]"></div>
              <div class="flex justify-between items-center mb-sm md:mb-md gap-sm">
                <div class="px-sm py-xs bg-secondary-container/20 border border-secondary/20 text-secondary rounded text-[11px] font-bold uppercase tracking-widest truncate max-w-[70%]">
                  Organic Chemistry • Level 8
                </div>
                <div class="flex items-center gap-xs sm:gap-sm text-white flex-shrink-0">
                  <span class="material-symbols-outlined text-secondary text-sm md:text-base animate-pulse">timer</span>
                  <span class="font-bold text-base md:text-h3 neon-text-cyan tabular-nums" id="timer">00:45</span>
                </div>
              </div>
              <h2 class="text-sm sm:text-base md:text-h2 text-white font-semibold leading-tight tracking-tight">
                Identify the major product of the reaction between 1-methylcyclohexene and NBS in the presence of light and peroxides.
              </h2>
              <div class="mt-md md:mt-xl h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div class="h-full bg-secondary shadow-[0_0_12px_#00e3fd] w-2/3 transition-all duration-1000"></div>
              </div>
            </section>

            <section class="grid grid-cols-1 md:grid-cols-2 gap-sm md:gap-gutter">
              <button class="glass-panel group relative rounded-xl p-sm md:p-lg text-left border border-white/10 transition-all hover:border-secondary bg-white/[0.02] active:scale-[0.98] cursor-pointer flex items-center min-h-[64px]">
                <div class="flex items-center gap-sm md:gap-md w-full">
                  <div class="w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white font-bold text-xs md:text-h3 group-hover:bg-secondary group-hover:text-on-secondary flex-shrink-0 transition-colors">A</div>
                  <p class="text-xs md:text-body-lg text-on-tertiary group-hover:text-white font-medium leading-tight">3-bromo-1-methylcyclohexene</p>
                </div>
              </button>

              <button class="glass-panel group relative rounded-xl p-sm md:p-lg text-left border border-white/10 transition-all hover:border-secondary bg-white/[0.02] active:scale-[0.98] cursor-pointer flex items-center min-h-[64px]">
                <div class="flex items-center gap-sm md:gap-md w-full">
                  <div class="w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white font-bold text-xs md:text-h3 group-hover:bg-secondary group-hover:text-on-secondary flex-shrink-0 transition-colors">B</div>
                  <p class="text-xs md:text-body-lg text-on-tertiary group-hover:text-white font-medium leading-tight">1-bromo-2-methylcyclohexane</p>
                </div>
              </button>

              <button class="glass-panel group relative rounded-xl p-sm md:p-lg text-left border border-white/10 transition-all hover:border-secondary bg-white/[0.02] active:scale-[0.98] cursor-pointer flex items-center min-h-[64px]">
                <div class="flex items-center gap-sm md:gap-md w-full">
                  <div class="w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white font-bold text-xs md:text-h3 group-hover:bg-secondary group-hover:text-on-secondary flex-shrink-0 transition-colors">C</div>
                  <p class="text-xs md:text-body-lg text-on-tertiary group-hover:text-white font-medium leading-tight">6-bromo-1-methylcyclohexene</p>
                </div>
              </button>

              <button class="glass-panel group relative rounded-xl p-sm md:p-lg text-left border border-white/10 transition-all hover:border-secondary bg-white/[0.02] active:scale-[0.98] cursor-pointer flex items-center min-h-[64px]">
                <div class="flex items-center gap-sm md:gap-md w-full">
                  <div class="w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white font-bold text-xs md:text-h3 group-hover:bg-secondary group-hover:text-on-secondary flex-shrink-0 transition-colors">D</div>
                  <p class="text-xs md:text-body-lg text-on-tertiary group-hover:text-white font-medium leading-tight">1-(bromomethyl)cyclohexene</p>
                </div>
              </button>
            </section>

            <div class="relative h-40 md:h-48 rounded-xl overflow-hidden bg-gradient-to-br from-[#001021] to-[#001b3d] shadow-2xl border border-white/10 flex items-center justify-center">
              <div class="absolute inset-0 opacity-10 pointer-events-none" style="background-image: radial-gradient(circle at 50% 50%, #00e3fd 1px, transparent 1px); background-size: 20px 20px;"></div>
              <div class="text-center p-md relative z-10 space-y-1">
                <div class="text-[10px] md:text-label-sm font-bold text-on-tertiary uppercase tracking-[0.2em] opacity-80">Current Momentum</div>
                <div class="text-xl sm:text-2xl md:text-h1 font-black text-white tracking-[0.15em] uppercase neon-text-cyan scale-105">7X MULTIPLIER</div>
                <div class="inline-block mt-xs px-md py-1 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-secondary text-[11px] font-bold uppercase tracking-wider animate-pulse">FOCUSED STATE ACTIVE</div>
              </div>
            </div>

          </div>
        </main>
        
        <aside class="w-full lg:w-80 lg:fixed lg:right-0 lg:top-16 lg:bottom-8 p-sm md:p-md bg-[#001021] border-t lg:border-t-0 lg:border-l border-white/5 shadow-2xl z-30 flex flex-col gap-md overflow-y-auto">
          <div class="flex items-center justify-between px-xs pb-xs border-b border-white/5">
            <h3 class="text-sm md:text-base font-bold text-white flex items-center gap-xs font-h3">
              <span class="material-symbols-outlined text-secondary text-base md:text-lg">groups</span>
              Survival Board
            </h3>
            <span class="text-[11px] font-bold text-on-tertiary border border-white/10 rounded-full px-2 py-0.5 bg-white/5 uppercase tracking-wide">
              ${aliveCount}/${totalCount} Alive
            </span>
          </div>
          
          <div class="flex flex-col gap-sm md:gap-md">
            ${lobbyPlayers.map(p => PlayerSurvivalCard(p)).join("")}
          </div>
          
          <div class="mt-auto p-md bg-black/20 rounded-xl border border-white/5 space-y-sm">
            <div class="text-[11px] font-bold text-white flex items-center gap-xs uppercase tracking-wider">
              <span class="w-2 h-2 rounded-full bg-error animate-ping shadow-[0_0_8px_#ba1a1a]"></span>
              MATCH EVENTS
            </div>
            <div class="space-y-1.5 text-[11px] leading-tight font-medium text-on-tertiary max-h-24 overflow-y-auto">
              <div><span class="text-secondary font-bold">Vector_Zero</span> lost a life</div>
              <div><span class="text-error font-bold">Void_Scholar</span> ELIMINATED</div>
              <div class="text-white neon-text-green"><span class="font-bold">Alex_Cipher</span> hit a 10-streak!</div>
            </div>
          </div>
        </aside>

      </div>

      <footer class="fixed bottom-0 left-0 right-0 z-40 bg-[#000814] text-secondary border-t border-white/5 flex justify-center items-center h-8 px-md overflow-hidden select-none pointer-events-none">
        <div class="text-[10px] uppercase tracking-widest whitespace-nowrap opacity-50 animate-pulse">
          © 2026 Nexus Learn Global Match Activity: [LIVE TICKER] • REGIONAL SERVER 04: ACTIVE • 1.2M PARTICIPANTS WORLDWIDE • NEXT SEASON IN 12D 04H 22M
        </div>
      </footer>

    </div>
  `;

  // ⏱️ High-Intensity Dynamic Core Match Timer Countdown loop configuration execution tracking block
  let timeLeft = 45;
  const timerElement = target.querySelector("#timer");

  activeRoyaleTimerId = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(activeRoyaleTimerId);
      activeRoyaleTimerId = null;
      if (timerElement) {
        timerElement.innerText = "00:00";
        timerElement.classList.add("text-error", "animate-pulse", "neon-text-red");
      }
    } else {
      const displaySeconds = timeLeft < 10 ? `0${timeLeft}` : timeLeft;
      if (timerElement) {
        timerElement.innerText = `00:${displaySeconds}`;
        if (timeLeft <= 10) {
          timerElement.classList.remove("neon-text-cyan");
          timerElement.classList.add("text-error", "neon-text-red");
        }
      }
    }
  }, 1000);
};