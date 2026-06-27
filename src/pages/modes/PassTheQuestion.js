// Active tracking reference variable to completely eliminate dangling countdown intervals
let activePassTimerId = null;

/**
 * 🧱 LAYOUT SUB-COMPONENTS
 */
export const PassTheQuestionHeader = () => /*html*/ `
  <header class="fixed top-0 left-0 right-0 w-full z-50 flex justify-between items-center px-md md:px-lg h-16 bg-tertiary/80 backdrop-blur-md border-b border-outline-variant/20 select-none">
    <div class="text-base md:text-h3 font-black tracking-tighter text-secondary-container neon-text-cyan">
      ACADEMY MATCH
    </div>
    <nav class="hidden md:flex items-center gap-md lg:gap-xl">
      <a class="text-secondary-container font-bold border-b-2 border-secondary-container pb-1 text-label-sm" href="#">Arena</a>
      <a class="text-outline hover:text-secondary-container transition-colors text-label-sm" href="#">Teams</a>
      <a class="text-outline hover:text-secondary-container transition-colors text-label-sm" href="#">Leaderboard</a>
      <a class="text-outline hover:text-secondary-container transition-colors text-label-sm" href="#">Library</a>
    </nav>
    <div class="flex items-center gap-sm md:gap-md">
      <button class="material-symbols-outlined p-sm rounded-full hover:bg-secondary-container/10 transition-all text-secondary-container text-lg md:text-xl cursor-pointer">notifications</button>
      <button class="material-symbols-outlined p-sm rounded-full hover:bg-secondary-container/10 transition-all text-secondary-container text-lg md:text-xl cursor-pointer">settings</button>
      <div class="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-secondary-container overflow-hidden flex-shrink-0">
        <img class="w-full h-full object-cover" alt="User Vision Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVp_Kvqngh0fuoNcqw3zvnl-2H9arOKsnUdag4IkAeuXHBDStsA6vBJV_LaicDqnkPAo5SPZr4EoTo227yxoFOiRrBUmuV1E1n5vpNE-nrz-zRZ8mjxJicFjwn9RUSqjENZyRkZcYQAQcGU0VsypjlLwrqaiN6LTw4emfynxMm9MPB8vXMd3q3VPiDJszXTXawkJnTptsoy4-VVWem6uZ-nxkZv2ZSvadTTtMdDZmZ1McRS40alLozvpeBEH48i_fb3VUJ65FTFxU" />
      </div>
    </div>
  </header>
`;

/**
 * 🎮 MAIN PAGE CONTROLLER
 */
export const renderPassTheQuestionPage = async (target, subjectId = "mathematics") => {
  // Clear any dangling background operational tickers instantly
  if (activePassTimerId) {
    clearInterval(activePassTimerId);
    activePassTimerId = null;
  }

  // Active turn state and score tracking data arrays mock schema
  const matchPlayers = [
    { name: "Ace_Pilot_88", rank: "1st", score: "2,840", status: "Active Turn", isActive: true, isOut: false, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDw8JRuzqIuoUeWYk6JYtiIVpiaZta-2eS8XPRMyM1uSE7UsVyrzGcQoMWaIw61JUKIiZVPWalDvQGzWa4dNXvKWTlWakziK73Nh7VyeAYbnqgWFihZNAgGXqixxX1vICDTuF3LXELjRAIOJuehjIxOpykrAfpzOwCFrG2S_QrtjbNJVllKXp_ULHj8nkCV_gjsaVh9-dccNW4jMOE_LwJYgT44CC1qVFbenrJBQl_gAxnrdw4zrsvKcXVmqgoTVMIvIJG3eZ0AXl0" },
    { name: "Scholar_Runner", rank: "2nd", score: "2,410", status: "CLAIMED", isActive: false, isOut: false, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuiUZUet21uq7VgzBVgvuxRm7fAGWgznF0gyrvV0w102koGdqvB7mIs61fVxZwtSS173nOlfvomCrqAEXBD_JsDTqi5MV4SsOPYQE4hzCqloZT6wj3K-mwF8zAXJYrgaRbyXfFh04ivonyutuhW_1BsH_QKVHq_lMl1Aqqd2YGNFyRr2MEz9-9Qse00MlmaUcOzidDlRWDjqsPEb73mVhVB-cymgNFLTB6yOKSeiAZuyXIcQxZ4zeg7ZcbpsPszwmA60cSk4bxiw8" },
    { name: "Quantum_Drift", rank: "3rd", score: "1,980", status: "QUEUED", isActive: false, isOut: false, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_aZJLhoqT1B9-Bwbu6ex3IgVdXTYDZFhMvMqZgZTWU0ZEVfzoi9wTwtpIt-s2IpoSaUt1CDiqcpmczWmy6S3EkIK43Pjku0YHBcJ6cEcEajfAGgQZQ8vsedbrO5FuGjuusvQoyim6HIAJHygKs3Bx0GfnEfszBK2RTMqOOcmLFNa8G3ai7FpUy0uZ6JTJwSWar35Jq8JkHkY7_Rl7g-N_KhSDcYibJufpr-EOH79ZzkPKGOeMBgOkNefyABFMyovGt_Bl-OVXJ1A" },
    { name: "Void_Walker", rank: "OUT", score: "850", status: "ELIMINATED", isActive: false, isOut: true, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAx6pr7Q4EcZwiZIEPpoeWuGobmYW-PoBRUpxAxqFEPiAQaujFpcXJQLdLE4Qq5ejath2asUh0c55xUoup11_or-CYHQsF6wzAj1lOuJ5mGNSnyEMB3_RpTpvxIjBdbgq515F9Qs0Hd0DuoRg0fG3_XalsO_DXAsc2FFGxWVES7uT3b8bRiz4HsblAC00nNhXj17Cn4Penbo-PQQjP6zJGIe9iPtn5TwysYlUcMWb8lMQBlc4mthFX9STbUYjICyYCIzHJzpzl2q60" }
  ];

  // Inject optimized modular bento interface structure
  target.innerHTML = /*html*/ `
    <div class="bg-tertiary text-on-tertiary min-h-screen w-full relative flex flex-col pt-16 pb-24 overflow-x-hidden">
      
      ${PassTheQuestionHeader()}
      
      <main class="w-full max-w-[1280px] mx-auto p-sm sm:p-md md:p-lg flex flex-col gap-sm md:gap-lg flex-grow justify-center min-w-0">

        <div class="glass-panel rounded-xl border border-outline-variant/20 overflow-hidden flex flex-col bg-white/[0.01]">
          
          <div class="p-sm md:p-md bg-primary-container/40 flex flex-wrap sm:flex-nowrap justify-between items-center border-b border-outline-variant/10 gap-sm select-none">
            <div class="flex items-center gap-md md:gap-lg">
              <div class="flex flex-col">
                <span class="text-[9px] md:text-label-sm text-secondary-container uppercase tracking-widest font-bold">Current Subject</span>
                <span class="text-xs md:text-body-md font-bold text-white whitespace-nowrap">Calculus III: Vector Fields</span>
              </div>
              <div class="h-8 w-px bg-outline-variant/20 flex-shrink-0"></div>
              <div class="flex flex-col">
                <span class="text-[9px] md:text-label-sm text-secondary-container uppercase tracking-widest font-bold">Difficulty</span>
                <div class="flex gap-1 mt-1 flex-shrink-0">
                  <div class="w-3.5 h-1.5 rounded-full bg-secondary-container"></div>
                  <div class="w-3.5 h-1.5 rounded-full bg-secondary-container"></div>
                  <div class="w-3.5 h-1.5 rounded-full bg-secondary-container"></div>
                  <div class="w-3.5 h-1.5 rounded-full bg-secondary-container/20"></div>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-xs text-right ml-auto sm:ml-initial flex-shrink-0">
              <span class="material-symbols-outlined text-secondary-container text-base md:text-lg">query_stats</span>
              <span class="text-[11px] md:text-label-sm text-on-surface-variant font-semibold">84% Success Rate</span>
            </div>
          </div>
          
          <div class="p-sm md:p-xl grid grid-cols-1 lg:grid-cols-2 gap-md md:gap-xl relative min-h-[360px]">
            
            <div class="flex flex-col justify-center min-w-0">
              <span class="text-secondary-container text-[11px] font-black uppercase tracking-wider mb-xs">QUESTION 08/15</span>
              <h2 class="text-sm sm:text-base md:text-h2 text-white font-semibold leading-snug mb-md md:mb-lg">
                Evaluate the line integral ∫<sub>C</sub> F · dr, where F(x, y, z) = sin(x)i + cos(y)j + xzk and C is the curve given by r(t) = t<sup>3</sup>i - t<sup>2</sup>j + tk, 0 ≤ t ≤ 1.
              </h2>
              
              <div class="space-y-sm w-full">
                <button class="pass-opt-btn w-full flex items-center p-sm md:p-md rounded-lg border border-outline-variant/20 bg-white/[0.02] hover:bg-secondary-container/10 hover:border-secondary-container group transition-all text-left cursor-pointer min-h-[48px]">
                  <span class="w-7 h-7 md:w-8 md:h-8 rounded bg-primary-container flex items-center justify-center text-secondary-container font-bold text-xs md:text-sm mr-sm md:mr-md group-hover:bg-secondary-container group-hover:text-primary-container transition-colors flex-shrink-0">A</span>
                  <span class="text-xs md:text-body-md text-white/80 font-medium leading-tight">1/4 sin(1) + 1/3 cos(1) + 1/12</span>
                </button>
                <button class="pass-opt-btn w-full flex items-center p-sm md:p-md rounded-lg border border-secondary-container bg-secondary-container/10 group transition-all text-left cursor-pointer min-h-[48px]">
                  <span class="w-7 h-7 md:w-8 md:h-8 rounded bg-secondary-container flex items-center justify-center text-primary-container font-bold text-xs md:text-sm mr-sm md:mr-md flex-shrink-0">B</span>
                  <span class="text-xs md:text-body-md text-white font-semibold leading-tight">1 - cos(1) + sin(1) + 1/5</span>
                </button>
                <button class="pass-opt-btn w-full flex items-center p-sm md:p-md rounded-lg border border-outline-variant/20 bg-white/[0.02] hover:bg-secondary-container/10 hover:border-secondary-container group transition-all text-left cursor-pointer min-h-[48px]">
                  <span class="w-7 h-7 md:w-8 md:h-8 rounded bg-primary-container flex items-center justify-center text-secondary-container font-bold text-xs md:text-sm mr-sm md:mr-md group-hover:bg-secondary-container group-hover:text-primary-container transition-colors flex-shrink-0">C</span>
                  <span class="text-xs md:text-body-md text-white/80 font-medium leading-tight">sin(1) - cos(1) + 1/2</span>
                </button>
                <button class="pass-opt-btn w-full flex items-center p-sm md:p-md rounded-lg border border-outline-variant/20 bg-white/[0.02] hover:bg-secondary-container/10 hover:border-secondary-container group transition-all text-left cursor-pointer min-h-[48px]">
                  <span class="w-7 h-7 md:w-8 md:h-8 rounded bg-primary-container flex items-center justify-center text-secondary-container font-bold text-xs md:text-sm mr-sm md:mr-md group-hover:bg-secondary-container group-hover:text-primary-container transition-colors flex-shrink-0">D</span>
                  <span class="text-xs md:text-body-md text-white/80 font-medium leading-tight">3/4 + cos(1) - sin(1)</span>
                </button>
              </div>
            </div>
            
            <div class="relative flex items-center justify-center rounded-xl bg-primary-container/10 border border-outline-variant/10 overflow-hidden p-md min-h-[260px] lg:min-h-0">
              <div class="absolute inset-0 pointer-events-none opacity-20">
                <svg height="100%" preserveAspectRatio="none" viewBox="0 0 100 100" width="100%">
                  <defs>
                    <pattern height="10" id="grid" patternUnits="userSpaceOnUse" width="10">
                      <path class="text-secondary-container" d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" stroke-width="0.1"></pattern>
                    </pattern>
                  </defs>
                  <rect fill="url(#grid)" height="100%" width="100%"></rect>
                  <path d="M 0 50 Q 25 20, 50 50 T 100 50" fill="none" stroke="#00e3fd" stroke-width="0.5"></path>
                  <circle cx="50" cy="50" fill="#00e3fd" r="1"></circle>
                </svg>
              </div>
              <div class="z-10 text-center select-none w-full">
                <div class="w-48 h-48 sm:w-56 sm:h-56 mx-auto relative">
                  <img class="w-full h-full object-contain mix-blend-screen opacity-80" alt="3D Calculus Vector Field Graph Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4jzlUoSgqV60DVGCGBeV005WpU6Hibgz7HS-avlKgjpUDSjFgWOQWXccQH1H435kVYJy88OqOaqVeiPEn500q6rNYhEUsvnZb85Len5-74AuxrPb7OOUSFanSPlu7oBsZuWvPXMOCupOfFN7Fyz2csXGngCZ_tQ9DLrKdVxfA21hZPpAyfLFwK2u0k3eMGsQ9dQ3eyzGN53jkVvYIk5WqzhSdoK1kCVM2A_O_Iz6o4Ty3inKmvL2whcUUS-qyYbgzib3E_D4HlXY" />
                </div>
                <p class="text-[11px] text-outline-variant mt-2 italic font-medium">Interactive Vector Mapping: Visualize Curve C through Field F</p>
              </div>
            </div>
            
          </div>
          
          <div class="p-sm md:p-md bg-primary-container/40 border-t border-outline-variant/10 flex justify-between items-center px-4 md:px-xl gap-md select-none w-full">
            <div class="flex gap-sm md:gap-md">
              <button id="pass-skip-btn" class="flex items-center gap-1.5 px-3 md:px-lg py-2.5 rounded-full border border-secondary-container text-secondary-container hover:bg-secondary-container/10 transition-all font-button text-xs md:text-sm cursor-pointer font-bold whitespace-nowrap">
                <span class="material-symbols-outlined text-sm md:text-base">fast_forward</span>
                PASS QUESTION
              </button>
              <button id="pass-submit-btn" class="flex items-center gap-1.5 px-3 md:px-lg py-2.5 rounded-full bg-secondary-container text-primary-container font-button text-xs md:text-sm hover:scale-105 transition-all shadow-lg shadow-secondary-container/20 cursor-pointer font-black whitespace-nowrap">
                <span class="material-symbols-outlined text-sm md:text-base">check_circle</span>
                SUBMIT ANSWER
              </button>
            </div>
            <div class="flex items-center gap-xs sm:gap-sm flex-shrink-0 text-right">
              <div class="flex flex-col items-end justify-center">
                <span class="text-[9px] md:text-label-sm text-outline-variant uppercase font-medium leading-none">Streak Bonus</span>
                <span class="text-xs md:text-body-md font-black text-secondary-container mt-0.5 leading-none">+150 PTS</span>
              </div>
              <div class="w-px h-8 bg-outline-variant/20 mx-xs sm:mx-sm flex-shrink-0"></div>
              <button class="p-1 rounded-full text-outline-variant hover:text-secondary-container transition-colors cursor-pointer flex items-center justify-center">
                <span class="material-symbols-outlined text-sm md:text-base">help</span>
              </button>
            </div>
          </div>
          
        </div>

        <!-- PLAYERS GRID -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-sm md:gap-md pt-sm">
          ${matchPlayers.map(p => {
            if (p.isOut) {
              return /*html*/`
                <div class="glass-panel opacity-40 rounded-xl border border-error/30 p-md flex flex-col items-center grayscale relative min-h-[220px] justify-between">
                  <div class="w-full flex justify-start mb-xs">
                    <span class="text-[10px] md:text-label-sm font-black text-error bg-error-container/20 px-2 py-0.5 rounded uppercase tracking-wider">${p.rank}</span>
                  </div>
                  <div class="relative w-16 h-16 sm:w-20 sm:h-20 mb-sm">
                    <div class="m-1 w-[calc(100%-8px)] h-[calc(100%-8px)] rounded-full overflow-hidden border-2 border-error/50">
                      <img class="w-full h-full object-cover" alt="Out Profile" src="${p.avatar}" />
                    </div>
                    <div class="absolute inset-0 flex items-center justify-center bg-error/20 rounded-full">
                      <span class="material-symbols-outlined text-error text-2xl sm:text-3xl">skull</span>
                    </div>
                  </div>
                  <h4 class="text-xs sm:text-body-md font-bold text-error/60 truncate max-w-full">${p.name}</h4>
                  <div class="text-lg sm:text-h2 font-bold tracking-tighter text-error/40">${p.score}</div>
                  <div class="text-[10px] sm:text-label-sm uppercase tracking-widest text-error/60 font-semibold mt-1">${p.status}</div>
                </div>
              `;
            }
            return /*html*/`
              <div class="glass-panel ${p.isActive ? 'border-2 border-secondary-container bg-secondary-container/10 shadow-lg shadow-secondary-container/10' : 'opacity-60 border border-outline-variant/30 hover:opacity-100'} rounded-xl p-md flex flex-col items-center transition-all duration-200 min-h-[220px] justify-between">
                <div class="w-full flex justify-between items-center mb-xs">
                  <span class="text-[10px] md:text-label-sm font-black ${p.isActive ? 'text-secondary-container bg-primary-container' : 'text-outline-variant bg-white/5'} px-2 py-0.5 rounded uppercase tracking-wider">${p.rank}</span>
                  ${p.isActive ? /*html*/`
                    <div class="flex items-center gap-1 bg-secondary-container text-primary-container px-2 py-0.5 rounded-full shadow-md animate-pulse">
                      <span class="material-symbols-outlined text-xs md:text-sm font-bold">timer</span>
                      <span class="text-[10px] md:text-label-sm font-black tabular-nums" id="live-turn-timer">12s</span>
                    </div>
                  ` : ""}
                </div>
                <div class="relative w-16 h-16 sm:w-20 sm:h-20 mb-sm flex-shrink-0">
                  ${p.isActive ? `<div class="absolute inset-0 rounded-full border-2 border-secondary-container border-dashed animate-spin" style="animation-duration: 8s"></div>` : ""}
                  <div class="m-1 w-[calc(100%-8px)] h-[calc(100%-8px)] rounded-full overflow-hidden border-2 ${p.isActive ? 'border-secondary-container' : 'border-outline-variant/40'}">
                    <img class="w-full h-full object-cover" alt="Competitor Profile" src="${p.avatar}" />
                  </div>
                  <div class="absolute bottom-0 right-0 ${p.isActive ? 'bg-secondary-container text-primary-container' : 'bg-outline-variant text-background'} text-[8px] font-black px-1.5 py-0.5 rounded border border-background tracking-wider uppercase">${p.isActive ? 'READY' : 'WAITING'}</div>
                </div>
                <h4 class="text-xs sm:text-body-md font-black ${p.isActive ? 'text-secondary-container' : 'text-outline-variant'} truncate max-w-full">${p.name}</h4>
                <div class="text-lg sm:text-h2 font-bold tracking-tighter ${p.isActive ? 'text-white' : 'text-outline-variant/80'}">${p.score}</div>
                <div class="flex items-center gap-1 mt-1 ${p.isActive ? 'text-secondary-container' : 'text-outline-variant/60'} font-semibold">
                  <span class="material-symbols-outlined text-sm md:text-[18px]" style="font-variation-settings: 'FILL' 1">${p.isActive ? 'verified' : p.status === 'CLAIMED' ? 'check_circle' : 'hourglass_empty'}</span>
                  <span class="text-[10px] sm:text-label-sm uppercase tracking-widest">${p.status}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </main>

      <footer class="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center gap-sm md:gap-md px-md py-1.5 bg-[#070b0d]/90 backdrop-blur-xl rounded-full w-[92%] sm:w-auto min-w-[300px] border border-white/10 shadow-xl shadow-black/50">
        <button class="flex items-center gap-1.5 text-white/60 px-3 py-2 hover:text-secondary-container transition-colors font-medium text-xs md:text-sm cursor-pointer whitespace-nowrap">
          <span class="material-symbols-outlined text-sm md:text-base">chat_bubble</span>
          QUICK CHAT
        </button>
        <div class="h-5 w-[1px] bg-white/10 flex-shrink-0"></div>
        <button id="pass-lobby-cancel" class="flex items-center gap-1.5 bg-white/5 border border-white/10 text-white rounded-full px-4 py-2 hover:bg-error/20 hover:border-error/30 hover:text-error transition-all font-bold text-xs md:text-sm cursor-pointer whitespace-nowrap active:scale-95">
          <span class="material-symbols-outlined text-sm md:text-base">cancel</span>
          LEAVE MATCH
        </button>
      </footer>

    </div>
  `;

  // ⏱️ Synchronous Ticker Logic (Looping smoothly from 12 seconds downward)
  let secondsLeft = 12;
  const timerDisplayNode = target.querySelector("#live-turn-timer");

  activePassTimerId = setInterval(() => {
    secondsLeft--;
    if (secondsLeft < 0) secondsLeft = 30; // Reset parameter index loop for frontend demo visibility
    if (timerDisplayNode) {
      timerDisplayNode.innerText = `${secondsLeft}s`;
    }
  }, 1000);

  // Bind click ripple button animation shrink properties natively to layout options
  target.querySelectorAll(".pass-opt-btn").forEach((btn) => {
    btn.addEventListener("mousedown", () => { btn.style.transform = "scale(0.98)"; });
    btn.addEventListener("mouseup", () => { btn.style.transform = "none"; });
  });

  // Wire up back redirection navigation event paths cleanly to prevent ticking loops
  const escapeBtn = target.querySelector("#pass-lobby-cancel");
  if (escapeBtn) {
    escapeBtn.addEventListener("click", () => {
      if (activePassTimerId) {
        clearInterval(activePassTimerId);
        activePassTimerId = null;
      }
      window.history.back();
    });
  }
};