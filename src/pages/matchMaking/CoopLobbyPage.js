// Global reference pointer context to clear active ticker timers cleanly on unmount
let activeCoopTimerId = null;

/**
 * Subject Name resolver helper
 */
const resolveSubjectName = (subjectId) => {
  const map = {
    mathematics: "Mathematics",
    computer_science: "Computer Science",
    physics: "Physics",
    chemistry: "Chemistry",
    economics: "Economics",
    sociology: "Sociology"
  };
  return map[subjectId.toLowerCase()] || subjectId.toUpperCase();
};

/**
 * 🎮 MAIN PAGE CONTROLLER
 */
export const renderCoopLobby = async (modeId, target, subjectId = "general") => {
  // Clear any dangling intervals running from previous view mount states instantly
  if (activeCoopTimerId) {
    clearInterval(activeCoopTimerId);
    activeCoopTimerId = null;
  }

  const subjectName = resolveSubjectName(subjectId);
  
  // 🧩 Extract slot sizing context dynamically from mode strings (e.g., "coop_2v2" -> 2 slots)
  const squadSizeMatch = modeId.match(/\d+/);
  const teamPlayerCount = squadSizeMatch ? parseInt(squadSizeMatch[0]) : 4; 
  const displayLabelFormat = `${teamPlayerCount}v${teamPlayerCount} CO-OP`;

  // Active user data layer profile schema tracking mocks
  const activeUser = {
    username: "Ace_Pilot_88",
    elo: "2,450",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2i6IhZaCSFjDo_S2PuCqTWbLN3NAtuuK1sNr0dplnrZH5mKfnkagJgGS630pEwRkt3mgQsNH6y1Yj23M-X5x868c39R3QhBQgoasvLShom8HpHc4g6cB9jWAGgNUAgwaONLC3temKAKvx1soW-aowbL_0XXDOoBqcTtgvf6vZuQELsS0S18g88kNLrYg7LfSpsV-ZcnkmQbX-pEBrQdtRAUB3TvsikpASOJ_wfPET_-OED3a2z3qEZckvHneUXtFhjYbmbO9znAM"
  };

  // Build out dynamic Allies Side Arrays dynamically based on variation parameters
  const connectedTeammates = [
    { username: "Scholar_Runner", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfa5UW89vkfGWEExmLWuapiJ25k1wF3TWAerG1Vx0D3oCwHVDNwFp3S_X8vz2O857UxYKg_v_R5vOoMTZ9kvvLiqm_jsSsjEcT8tIw7ENHWpjU222M3LvtFEGABnS6yNzyfNBHO7bAIjP08ROCe1b-m4zywE0CAX0rWxS5WY2MtOurQnc09eV2dIeMIDv3x4i9bSJAO2XLih_eAuKvf4YmL9Eprpre-XaGKY3ra_aMH8019A2gFlUZ29fvAeF6yaMyU05pqxQEgfE" },
    { username: "Matrix_Minds", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlwYduPibeDXPAAhpPJycu5bJBcLLLlv6OwaUAy3PIpeO0tnYrY89csI1y3M2AehVwrprfihM6gKScsI2nQGaS2RpXF2WasAEoPBkpfd-g6mh1j7MeLFkfDd0iAdtWHQA2HUak9r0zq7IpISdJTvhJZCw-aYnV8djj-r7bF9PnYETmCzx0lAGhJMnpHYgpmKPiKDPkwkuqRvX5_p6FR_69EX7NSjluaM52eZn2tAXZOGDuuOFSlGfj0vuIu_qw7T6rFQkDsxtSSiM" },
    { username: "Vector_Voyager", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOCpyYE4zEKvn0Qvna06DPbRfZUHX27zeefDYIHdLRjOVh_TRsI6kT_d830504PUQR2Si_O3iqRbD4xocgo73zRU-jtYCAtZ26er4TJXd2mN2cpVVm6TdmAa-xneZBEJ_8ANozZYlYM_4SihRBIDDcE5pXo89UtqjUFq5FHssckIGX2_UMsBwUWtk-kPP6fNm57tWyW-xU7gz7XJrN7-92RF7rGglPIcU6iKN5OcAUc7jWOWo11QGEH_Wt9_Pvp_XYd66vN798cd8" },
    { username: "Quantum_Kid", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOeUuWfDg4l9qMVDNftE0beKI159Vx3t6tTPqAl775MKB317xePPEfa4vHCtqgwuPlhTiCEhYB1aO09PhOEYuFZ9t_NgkD5L8vORWcZIOQCnq6-wTUrsqkuUsG6POob6rDgXaJV4EaQXTBaxEDkQanKipVukhJVVPxrne4hvLz6D4vWEXXlipSWt7fryPoXwVYvqPcswnxE9FycMhkwiTEkUhSqCkiXO7KTqeJrTcvOiMyXti7vs2HiDaIF5aNbacsdmEm1Dx-CmI2" }
  ];

  // 1. Build Allies Team HTML Stack
  let alliesHtmlCards = /*html*/`
    <div class="group relative bg-white/5 backdrop-blur-xl border border-secondary-container/30 rounded-xl p-md flex items-center gap-md transition-all hover:bg-white/10 hover:border-secondary-container/60 shadow-xl shadow-black/20">
      <div class="relative">
        <div class="w-14 h-14 rounded-full border-2 border-secondary-container p-0.5">
          <img class="w-full h-full object-cover rounded-full" alt="User Profile" src="${activeUser.avatar}" />
        </div>
        <span class="absolute bottom-0 right-0 w-4 h-4 bg-secondary-container rounded-full border-2 border-primary flex items-center justify-center">
          <span class="w-1.5 h-1.5 bg-primary rounded-full"></span>
        </span>
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-on-primary font-bold truncate">${activeUser.username}</p>
        <div class="flex items-center gap-xs">
          <span class="px-sm py-xs bg-secondary-container text-primary text-[10px] font-extrabold rounded-full">READY</span>
          <span class="text-outline text-[11px] font-medium uppercase tracking-tighter">Captain</span>
        </div>
      </div>
    </div>
  `;

  // Dynamic iteration generation for remaining structural ally metrics slots
  for (let i = 1; i < teamPlayerCount; i++) {
    const mate = connectedTeammates[i - 1] || { username: "Matching...", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWQNtvrGGEucNL4s3julCCuVuzYuUkQyKk1Oa9ouJOWx2P0qM3QP-874yzXfchJkFS3nZVKTPYCeROg5b4zfckXt5uggWoratop_u0PU93zzT7CdPYlkcMvK6opmp3Ptg9nTptw1mW-3D6F-r-WSJ2sb9eHFOu7-PYlLMTn0YQGK-xSzeBVf82peyJcR4JRTjp90oOSrmf6dGnU_YKWIT1PoC9TzZ1_gjy0GjDbSQeYeiQPVFXk-ee8rbWfQchx2iWaECicdffYGQ" };
    alliesHtmlCards += /*html*/`
      <div class="bg-white/5 backdrop-blur-md border border-outline-variant/10 rounded-xl p-md flex items-center gap-md transition-all hover:bg-white/10">
        <div class="relative">
          <div class="w-14 h-14 rounded-full border-2 border-on-secondary-container/30 p-0.5">
            <img class="w-full h-full object-cover rounded-full" alt="Teammate Profile" src="${mate.avatar}" />
          </div>
          <span class="absolute bottom-0 right-0 w-4 h-4 bg-secondary-container/50 rounded-full border-2 border-primary"></span>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-on-primary/80 font-semibold truncate">${mate.username}</p>
          <div class="flex items-center gap-xs">
            <span class="px-sm py-xs bg-white/10 text-on-primary-fixed-variant text-[10px] font-bold rounded-full">CONNECTED</span>
          </div>
        </div>
      </div>
    `;
  }

  // 2. Build Enemy Symmetrical Waiting Placeholder Cards
  let enemiesHtmlCards = "";
  for (let k = 0; k < teamPlayerCount; k++) {
    enemiesHtmlCards += /*html*/`
      <div class="relative group bg-white/[0.02] border border-dashed border-outline-variant/30 rounded-xl p-md flex flex-row-reverse items-center gap-md animate-pulse" style="animation-delay: ${k * 0.3}s">
        <div class="w-14 h-14 rounded-full border border-dashed border-outline-variant/50 flex items-center justify-center bg-white/5">
          <span class="material-symbols-outlined text-outline/50">person_search</span>
        </div>
        <div class="flex-1 text-right">
          <div class="h-4 w-24 bg-white/10 rounded ml-auto mb-2"></div>
          <div class="h-3 w-16 bg-white/5 rounded ml-auto"></div>
        </div>
      </div>
    `;
  }

  // Inject full parent frame content layouts context mapping structure node parameters
  target.innerHTML = /*html*/`
    <div class="bg-[#070b0d] text-white min-h-screen relative w-full overflow-hidden flex flex-col">
      
      <div class="fixed inset-0 grid-overlay opacity-20 pointer-events-none"></div>
      <div class="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-container blur-sphere rounded-full opacity-40 transition-transform blur-[120px]"></div>
      <div class="fixed bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-secondary/20 blur-sphere rounded-full opacity-30 transition-transform blur-[120px]"></div>
      <div class="fixed top-[20%] right-[10%] w-[30%] h-[30%] bg-on-primary-fixed-variant blur-sphere rounded-full opacity-20 transition-transform blur-[100px]"></div>
      
      <header class="fixed top-0 w-full z-50 bg-[#070b0d]/40 backdrop-blur-md border-b border-outline-variant/10 flex justify-between items-center px-lg h-16">
        <div class="flex items-center gap-md">
          <button id="lobby-back-btn" class="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-on-primary cursor-pointer transition-all active:scale-95 group border border-white/5">
            <span class="material-symbols-outlined text-[20px] group-hover:-translate-x-0.5 transition-transform">arrow_back</span>
          </button>
        </div>
        <div class="flex flex-col items-center">
          <div class="flex items-center gap-sm">
            <span class="w-8 h-[1px] bg-secondary-container"></span>
            <h1 class="text-label-sm font-bold tracking-[0.2em] text-secondary-container uppercase whitespace-nowrap">
              ${subjectName} • ${displayLabelFormat}
            </h1>
            <span class="w-8 h-[1px] bg-secondary-container"></span>
          </div>
        </div>
        <div class="flex items-center gap-md">
          <div class="bg-primary-container/60 border border-outline-variant/20 rounded-lg px-md py-sm flex items-center gap-sm">
            <div class="flex flex-col items-end">
              <span class="text-[10px] font-bold text-outline uppercase tracking-tighter">Current Rank</span>
              <span class="text-button font-button text-secondary-container tracking-tight font-semibold">${activeUser.elo} ELO</span>
            </div>
            <div class="w-8 h-8 rounded bg-gradient-to-br from-secondary-container to-primary-fixed-dim flex items-center justify-center shadow-lg shadow-secondary-container/20">
              <span class="material-symbols-outlined text-primary text-[18px]" style="font-variation-settings: 'FILL' 1">workspace_premium</span>
            </div>
          </div>
          <div class="w-10 h-10 rounded-full border-2 border-secondary-container/50 overflow-hidden p-0.5">
            <img class="w-full h-full object-cover rounded-full" alt="User Avatar" src="${activeUser.avatar}" />
          </div>
        </div>
      </header>

      <main class="relative pt-24 pb-32 px-md md:px-xl max-w-[1440px] mx-auto w-full flex-1 flex flex-col justify-center overflow-y-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center w-full">
          
          <div class="col-span-1 lg:col-span-4 flex flex-col gap-md">
            <div class="flex items-center gap-sm mb-xs">
              <span class="text-sm font-bold text-white uppercase tracking-widest">Team Alpha</span>
              <span class="px-md py-0.5 bg-secondary-container/20 text-secondary-container text-[10px] font-bold rounded uppercase tracking-wider">ALLIES</span>
            </div>
            <div class="flex flex-col gap-sm md:gap-md">${alliesHtmlCards}</div>
          </div>
          
          <div class="col-span-1 lg:col-span-4 flex flex-col items-center justify-center relative py-8 md:py-12">
            <div class="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
              <div class="w-[300px] h-[300px] bg-secondary-container/10 rounded-full blur-[60px]"></div>
            </div>
            <p class="text-label-sm font-bold text-secondary-container tracking-[0.3em] uppercase mb-lg text-center">
              FINDING COMPETITORS...
            </p>
            <div class="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex items-center justify-center">
              <div class="absolute inset-0 border-4 border-dashed border-secondary-container/40 rounded-full animate-spin" style="animation-duration: 20s"></div>
              <div class="absolute inset-4 border-4 border-t-secondary border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" style="animation-duration: 4s; animation-direction: reverse;"></div>
              <div class="text-center z-10">
                <div class="text-3xl md:text-5xl font-bold text-white tabular-nums tracking-tighter leading-none mb-xs" id="matchmaking-timer">00:14</div>
                <div class="text-[10px] md:text-label-sm text-outline font-medium tracking-widest uppercase">EST: 01:20</div>
              </div>
            </div>
            <div class="mt-lg flex flex-col items-center gap-sm">
              <div class="flex gap-xs">
                <span class="w-2 h-2 rounded-full bg-secondary-container animate-ping"></span>
                <span class="w-2 h-2 rounded-full bg-secondary-container/60 animate-pulse"></span>
                <span class="w-2 h-2 rounded-full bg-secondary-container/20 animate-pulse"></span>
              </div>
              <p class="text-xs md:text-body-md text-white/60 font-medium">Scanning for available teams...</p>
            </div>
          </div>
          
          <div class="col-span-1 lg:col-span-4 flex flex-col gap-md text-right">
            <div class="flex items-center justify-end gap-sm mb-xs">
              <span class="px-md py-0.5 bg-error/20 text-error text-[10px] font-bold rounded uppercase tracking-wider">OPPONENTS</span>
              <span class="text-sm font-bold text-white uppercase tracking-widest">Team Omega</span>
            </div>
            <div class="flex flex-col gap-sm md:gap-md">${enemiesHtmlCards}</div>
          </div>

        </div>
      </main>

      <nav class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center gap-md px-md py-2 bg-[#0c0e0f]/90 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl min-w-[90%] md:min-w-[540px]">
        <button id="coop-chat-btn" class="flex items-center gap-2 text-white/60 px-md py-sm hover:text-secondary-fixed-dim transition-all hover:scale-105 active:scale-95 cursor-pointer font-medium text-sm">
          <span class="material-symbols-outlined text-base md:text-lg">chat_bubble</span>
          <span>QUICK CHAT</span>
        </button>
        <div class="h-6 w-[1px] bg-white/10 mx-xs"></div>
        <button id="coop-ready-btn" class="flex items-center gap-2 bg-secondary-container text-secondary-fixed rounded-full px-lg py-2.5 shadow-lg shadow-secondary-container/20 hover:scale-105 transition-all active:scale-90 font-bold text-sm cursor-pointer relative overflow-hidden group">
          <span class="material-symbols-outlined text-base md:text-lg" style="font-variation-settings: 'FILL' 1">bolt</span>
          <span id="ready-text-node">READY UP</span>
        </button>
        <div class="h-6 w-[1px] bg-white/10 mx-xs"></div>
        <button id="coop-cancel-btn" class="flex items-center gap-2 text-white/60 px-md py-sm hover:text-error transition-all hover:scale-105 active:scale-95 cursor-pointer font-medium text-sm">
          <span class="material-symbols-outlined text-base md:text-lg">cancel</span>
          <span>CANCEL QUEUE</span>
        </button>
      </nav>

    </div>
  `;

  // ⏱️ Synchronized Active Counting Ticker Execution Logic (Counting DOWN smoothly)
  let seconds = 14;
  const timerEl = target.querySelector("#matchmaking-timer");

  activeCoopTimerId = setInterval(() => {
    seconds++;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (timerEl) {
      timerEl.textContent = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
  }, 1000);

  // Ready State Mutation Event Triggers
  const readyBtn = target.querySelector("#coop-ready-btn");
  const readyText = target.querySelector("#ready-text-node");
  if (readyBtn && readyText) {
    readyBtn.addEventListener("click", () => {
      readyBtn.classList.toggle("bg-secondary-container");
      readyBtn.classList.toggle("bg-white/5");
      readyBtn.classList.toggle("text-white");
      readyText.textContent = readyText.textContent === "READY UP" ? "WAITING..." : "READY UP";
    });
  }

  // Escape Execution Flow Redirect Event Hooks
  const escapeActionElements = [target.querySelector("#lobby-back-btn"), target.querySelector("#coop-cancel-btn")];
  escapeActionElements.forEach(btn => {
    if (btn) {
      btn.addEventListener("click", () => {
        if (activeCoopTimerId) {
          clearInterval(activeCoopTimerId);
          activeCoopTimerId = null;
        }
        router.navigate(`/battle/${subjectId}`); // Send the student directly back to the clean BattleHub selector context path!
      });
    }
  });

  // Background Interactive Mouse tracking vector mechanics transformation loop
  const handleMouseMoveEffect = (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    const spheres = target.querySelectorAll(".blur-sphere");
    spheres.forEach((sphere, idx) => {
      const moveX = (x - 0.5) * (20 * (idx + 1));
      const moveY = (y - 0.5) * (20 * (idx + 1));
      sphere.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  };

  target.addEventListener("mousemove", handleMouseMoveEffect);
};