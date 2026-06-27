// Active tracking references to fully prevent memory leakage on view changes
let activeBuzzerTimerId = null;
let activeBuzzerKeydownRef = null;

/**
 * 🧱 LAYOUT SUB-COMPONENTS
 */
export const BuzzerHeader = (matchNumber, subjectLabel) => /*html*/ `
  <header class="h-16 flex items-center flex-wrap justify-between px-4 py-4 md:px-margin z-10 relative select-none w-full border-b border-white/5 bg-white/[0.01] backdrop-blur-md">
    <div class="flex items-center gap-md ">
      <div class="px-3 py-1.5 rounded-lg flex items-center gap-sm border border-white/5">
        <span class="text-secondary-fixed-dim font-bold text-xs md:text-sm">MATCH #${matchNumber}</span>
        <div class="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></div>
        <span class="text-on-surface-variant font-medium text-[11px] uppercase tracking-wider">LIVE</span>
      </div>
    </div>
    
    <div class="top-3">
      <div id="buzzer-timer-container" class="text-on-tertiary px-5 py-2 rounded-full flex items-center gap-sm md:gap-md shadow-lg transition-colors duration-300 border border-white/10">
        <span class="material-symbols-outlined text-sm md:text-base font-bold">timer</span>
        <span class="font-bold text-sm md:text-h3 tracking-tighter tabular-nums" id="timer-display">00:08</span>
      </div>
    </div>
    
    <div class="flex items-center gap-sm md:gap-lg text-right">
      <div class="flex flex-col items-end justify-center">
        <span class="text-[9px] md:text-label-sm font-bold text-secondary-fixed-dim uppercase tracking-wider">ARENA: ${subjectLabel}</span>
        <span class="text-xs md:text-h3 font-black text-secondary-fixed tracking-tight uppercase">RANKED MATCH</span>
      </div>
      <div class="w-8 h-8 md:w-10 md:h-10 rounded-full border border-secondary-container/30 p-0.5 overflow-hidden flex-shrink-0">
        <img class="w-full h-full rounded-full object-cover" alt="User Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd_SpAkfHI774cVFqvC4VNwmRFXzkRD5QihARDb07lqyaquwEAQHPoNzZ2_iDGLXIOsgoV8jxfp-uVeEuI-kH11QKMV483F_zosVVzs245hjTYolVpaM_1tr7t9r5YE93KfadKlJL0CLhS-89uCqiIaoJ3OYRV2Fz60DK-9H7FDtlPnxYI2QHSmI4_KrWh3m9evclqOFhfrwT-sPeetS0lSZcrWzyhH_5hVxkRRNGjhm3PYU0B99w4TG8rGNDvfZW4AcO9Bq5dHac" />
      </div>
    </div>
  </header>
`;

/**
 * 🎮 MAIN PAGE CONTROLLER
 */
export const renderBuzzerPage = async (target, subjectId = "mathematics") => {
  // Clear any existing active background listeners and countdown trackers cleanly
  if (activeBuzzerTimerId) clearInterval(activeBuzzerTimerId);
  if (activeBuzzerKeydownRef) window.removeEventListener("keydown", activeBuzzerKeydownRef);
  activeBuzzerTimerId = null;
  activeBuzzerKeydownRef = null;

  const displaySubject = subjectId.toUpperCase().replace("_", " ");

  // Inject fully optimized modular architecture grid parameters
  target.innerHTML = /*html*/ `
    <div class="bg-primary text-on-primary min-h-screen relative w-full flex flex-col overflow-x-hidden bg-grid-pattern">
      
      ${BuzzerHeader("482", displaySubject)}
      
      <div class="flex-1 flex flex-col items-center mt-4 justify-center px-4 md:px-margin pb-xl pt-4 min-w-0">
        
        <div class="glass-panel w-full max-w-3xl rounded-xl p-md md:p-xl mb-8 md:mb-12 relative overflow-hidden bg-white/[0.02]">
          <div class="absolute top-0 left-0 w-1 h-full bg-secondary-container shadow-[0_0_8px_#00e3fd]"></div>
          <div class="flex justify-between items-center mb-md gap-md">
            <span class="text-secondary-fixed-dim font-bold text-[11px] uppercase tracking-widest">Question 12 of 20</span>
            <span class="bg-primary-container/80 text-on-primary-container px-2 py-0.5 rounded text-[10px] font-black border border-white/5">HARD (+50 PTS)</span>
          </div>
          <h2 class="text-base sm:text-xl md:text-h2 text-white font-semibold leading-tight mb-lg">
            What is the limit of <span class="text-secondary-container italic font-bold">(sin x)/x</span> as x approaches 0?
          </h2>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-sm md:gap-md opacity-30 select-none pointer-events-none ">
            <div class="border border-white/10 rounded-lg p-sm md:p-md flex items-center gap-md bg-white/5">
              <div class="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-white font-bold text-xs">A</div>
              <span class="text-xs md:text-sm font-medium">0</span>
            </div>
            <div class="border border-white/10 rounded-lg p-sm md:p-md flex items-center gap-md bg-white/5">
              <div class="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-white font-bold text-xs">B</div>
              <span class="text-xs md:text-sm font-medium">Infinity</span>
            </div>
            <div class="border border-white/10 rounded-lg p-sm md:p-md flex items-center gap-md bg-white/5">
              <div class="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-white font-bold text-xs">C</div>
              <span class="text-xs md:text-sm font-medium">1</span>
            </div>
            <div class="border border-white/10 rounded-lg p-sm md:p-md flex items-center gap-md bg-white/5">
              <div class="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-white font-bold text-xs">D</div>
              <span class="text-xs md:text-sm font-medium">Undefined</span>
            </div>
          </div>
        </div>

        <div class="relative flex items-center justify-center group my-2">
          <div class="absolute w-52 h-52 sm:w-64 sm:h-64 bg-error opacity-10 blur-3xl rounded-full animate-pulse pointer-events-none"></div>
          <button id="buzzer-btn" class="buzzer-glow relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-error hover:bg-[#d32f2f] flex flex-col items-center justify-center border-4 sm:border-8 border-white/10 cursor-pointer transition-all active:scale-95 shadow-xl select-none">
            <span class="text-white font-black text-lg sm:text-h2 tracking-tighter leading-none">BUZZ IN</span>
            <span id="buzzer-status-sub" class="text-white/60 font-bold text-[9px] uppercase tracking-widest mt-1">Ready</span>
            <div class="absolute inset-0 border border-white/10 rounded-full scale-105 pointer-events-none"></div>
          </button>
          
          <div class="absolute -bottom-12 text-center w-full pointer-events-none">
            <p class="text-on-surface-variant text-[10px] font-bold tracking-widest animate-bounce uppercase opacity-60">
              PRESS SPACEBAR OR CLICK
            </p>
          </div>
        </div>

      </div>

      <div class="w-full max-w-5xl mx-auto px-4 pb-20 md:pb-lg flex flex-wrap lg:flex-nowrap gap-sm md:gap-lg justify-center mt-auto min-w-0">
        
        <div class="relative w-full sm:w-[48%] lg:w-64 glass-panel rounded-xl p-sm md:p-md overflow-hidden bg-white/[0.02] border border-white/5 min-h-[64px]">
          <div class="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#070b0d]/80 backdrop-blur-xs select-none">
            <span class="material-symbols-outlined text-white text-lg sm:text-xl mb-xs" style="font-variation-settings: 'FILL' 1">lock</span>
            <span class="text-error font-black text-[9px] uppercase tracking-wider">Lockout Active</span>
          </div>
          <div class="flex items-center gap-sm md:gap-md">
            <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg grayscale opacity-40 overflow-hidden flex-shrink-0">
              <img class="w-full h-full object-cover" alt="Competitor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs3g0yJw92Du1GH7HvK1KhAWTkaCaejWCxfK4Trivb4kHDuzFeajDP3qBCKSfKJgusFQGNsj4iyUhqsgMNDv1dfKDtBCDbCFuvsO3NzBuccBfGLjxgeArPzcQESViHBUMKOjT_zUq6i8ntR-YuInet5fkLI2p7EJrwvMoqsVltJy5-PEnZ4Jglvgqg3kA_onY7sVEdudMMGAUFxN-Ujk0QjYMT0Mu4_UPVXuYoWe5B3St2ODgEbo2uH5EYYTfxKQ6kXjrqxrdSE6g" />
            </div>
            <div class="min-w-0">
              <h4 class="font-bold text-xs md:text-sm text-white/80 truncate">Cipher_Queen</h4>
              <div class="flex items-center gap-xs text-on-surface-variant text-[11px] font-medium mt-0.5">
                <span class="material-symbols-outlined text-xs">flash_on</span>
                <span>1,250 PTS</span>
              </div>
            </div>
          </div>
        </div>

        <div id="gold-pulse" class="relative w-full sm:w-[48%] lg:w-72 glass-panel rounded-xl p-sm md:p-md bg-white/[0.02] border border-yellow-500/20 shadow-lg min-h-[64px] flex flex-col justify-between">
          <div class="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-yellow-500 text-[#000a1e] px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-md flex items-center gap-0.5 whitespace-nowrap">
            <span class="material-symbols-outlined text-[11px]" style="font-variation-settings: 'FILL' 1">star</span>
            First Strike
          </div>
          <div class="flex items-center gap-sm md:gap-md pt-1">
            <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg border border-yellow-500/40 overflow-hidden flex-shrink-0">
              <img class="w-full h-full object-cover" alt="Strike Winner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCegm9ZnKcJe_v7dz-g4wyGt_HxS88a1KfAYVoCl_eNUgL3CLPVLt3Ebjy0IfTqm4HywoSM1ML5dZrQG7HISLDLItLQ_x78_LEkP2tzA6Gll8A6uIlOp-n5yWUw7rG7B4vFoa5_wBbcSLzx86PfStXQOrDD4b7Dcq3nUtxrRakIxkZ6zsjQFfUn6lB_vli7rIUdhFDuB1UvGFzdKO7Wpvd7N_YLTMCH4JGir-VAJT3eatu_2IQyD5psdMVzrRM3VdaV4Y-1E2Lp7VE" />
            </div>
            <div class="min-w-0">
              <h4 class="font-black text-xs md:text-sm text-white truncate">Arch-Mage</h4>
              <div class="flex items-center gap-xs text-yellow-400 text-[11px] font-black mt-0.5">
                <span class="material-symbols-outlined text-xs" style="font-variation-settings: 'FILL' 1">workspace_premium</span>
                <span>2,400 PTS</span>
              </div>
            </div>
            <div class="ml-auto bg-white/5 px-2 py-1 rounded text-right flex flex-col justify-center flex-shrink-0">
              <span class="text-[9px] text-white/40 font-bold uppercase tracking-tight leading-none block">TIME</span>
              <span class="text-xs text-yellow-400 font-black tabular-nums mt-0.5">0.42s</span>
            </div>
          </div>
        </div>

        <div class="relative w-full sm:w-[48%] lg:w-64 glass-panel rounded-xl p-sm md:p-md overflow-hidden bg-white/[0.02] border border-white/5 min-h-[64px]">
          <div class="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#070b0d]/80 backdrop-blur-xs select-none">
            <span class="material-symbols-outlined text-white text-lg sm:text-xl mb-xs" style="font-variation-settings: 'FILL' 1">lock</span>
            <span class="text-error font-black text-[9px] uppercase tracking-wider">Lockout Active</span>
          </div>
          <div class="flex items-center gap-sm md:gap-md">
            <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg grayscale opacity-40 overflow-hidden flex-shrink-0">
              <img class="w-full h-full object-cover" alt="Competitor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBceZ7M8b8MJZT6VAGtf0N9lfn_JKJUvY3mQ64_T1z0YXhCYT3-CDnh-cy4OvGivG34KwPrKnB0qN73j8oYQiuKmcreoPleq3V_qIw_WIV4GHdCkByy5rNR34CTW6tr0gyKP2lB7H5V850PiLjZSru6B2I7yH0Gor2sCQEyuhEIJTcpaQ1rHfUmFCj-cZlyWsSU5lMGMAvJQTVkLUZOybYFsHZNCtn0TTb7mQPHMf6o1qSlT5xpdFEGj5YltckRf0fbI-plJm7-fws" />
            </div>
            <div class="min-w-0">
              <h4 class="font-bold text-xs md:text-sm text-white/80 truncate">LogicGate_88</h4>
              <div class="flex items-center gap-xs text-on-surface-variant text-[11px] font-medium mt-0.5">
                <span class="material-symbols-outlined text-xs">flash_on</span>
                <span>980 PTS</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  `;

  // 🧮 Interactive DOM Reference Nodes
  const buzzerBtn = target.querySelector("#buzzer-btn");
  const buzzerStatus = target.querySelector("#buzzer-status-sub");
  const timerDisplay = target.querySelector("#timer-display");
  const timerContainer = target.querySelector("#buzzer-timer-container");

  // Interaction Click Handlers
  if (buzzerBtn) {
    buzzerBtn.addEventListener("mousedown", () => {
      buzzerBtn.classList.remove("buzzer-glow");
      buzzerBtn.style.backgroundColor = "#93000a";
      if (buzzerStatus) buzzerStatus.textContent = "LOCKING...";
    });

    buzzerBtn.addEventListener("mouseup", () => {
      buzzerBtn.classList.add("buzzer-glow");
      buzzerBtn.style.backgroundColor = "";
      if (buzzerStatus) buzzerStatus.textContent = "Ready";

      // Deploy subtle overlay strike animation pulse feedback layer
      const flashNode = document.createElement("div");
      flashNode.className = "fixed inset-0 bg-secondary-container/10 pointer-events-none z-50 transition-opacity duration-200 opacity-100";
      document.body.appendChild(flashNode);
      setTimeout(() => {
        flashNode.style.opacity = "0";
        setTimeout(() => flashNode.remove(), 200);
      }, 50);
    });
  }

  // 🎹 Spacebar Keyboard Shortcut Intercept Logic Execution Loop
  activeBuzzerKeydownRef = (e) => {
    if (e.code === "Space" && document.activeElement !== buzzerBtn) {
      e.preventDefault();
      if (!buzzerBtn) return;
      buzzerBtn.dispatchEvent(new Event("mousedown"));
      setTimeout(() => buzzerBtn.dispatchEvent(new Event("mouseup")), 100);
    }
  };
  window.addEventListener("keydown", activeBuzzerKeydownRef);

  // ⏱️ Run Local Countdown Ticker (Counting DOWN smoothly)
  let timeLeft = 8;
  activeBuzzerTimerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      if (timerDisplay) {
        timerDisplay.innerText = `00:0${timeLeft}`;
      }
      if (timeLeft < 3 && timerContainer) {
        timerContainer.classList.remove("timer-gradient");
        timerContainer.classList.add("bg-error");
      }
    } else {
      clearInterval(activeBuzzerTimerId);
      activeBuzzerTimerId = null;
    }
  }, 1000);
};