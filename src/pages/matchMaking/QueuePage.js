/**
 * 📚 SUBJECT-SPECIFIC TRIVIA POOLS
 * Keeps the fun facts tightly coupled with what the student is actively studying.
 */
const subjectTriviaPools = {
  mathematics: [
    "Calculus was co-discovered by Newton and Leibniz, leading to one of the greatest rivalries in scientific history.",
    "The symbol 'e' for the base of natural logarithms was chosen by Leonhard Euler.",
    "The concept of zero was first fully developed as a number in India by Brahmagupta.",
    "Pythagoras' Theorem was known to Babylonians centuries before Pythagoras lived."
  ],
  computer_science: [
    "Ada Lovelace is considered the first computer programmer for her work on the Analytical Engine.",
    "The first actual computer bug was a real moth found trapped inside a relay system in 1947.",
    "Binary code uses just 1s and 0s to control millions of logic paths inside your processor.",
    "The internet and the World Wide Web are different; the web is a service built on top of the internet infrastructure."
  ],
  general: [
    "Staying focused during study intervals improves retention mechanics by up to 40%.",
    "Challenging peers to timed academic matches builds fast neural pathways for exam recall!"
  ]
};

// Global reference pointer context to clear active ticker timers
let activeFactIntervalId = null;

/**
 * 🎮 MAIN PAGE CONTROLLER
 */
export const renderQueuePage = async (mode, target, subjectId = "general") => {
  // Clear any dangling intervals running from previous page mounts instantly
  if (activeFactIntervalId) {
    clearInterval(activeFactIntervalId);
    activeFactIntervalId = null;
  }

  // Fallback selector safety layer for subject criteria keys
  const activeSubjectKey = subjectTriviaPools[subjectId] ? subjectId : "general";
  const facts = subjectTriviaPools[activeSubjectKey];
  
  // Resolve mode titles cleanly
  const battleMode = mode === "flash_clash" ? "Flash Clash" : mode === "buzzer" ? "Hit the Buzzer (First Strike)" : "Sprint 1v1";
  
  // Dynamic active student data tracking context from localStorage
  const localProfile = JSON.parse(localStorage.getItem("nexus_user_profile") || "{}");
  const p1Name = localProfile.name || "Collins TYK";
  const p1Elo = localProfile.elo || "1080";
  const p1Initials = p1Name.slice(0, 2).toUpperCase();

  target.innerHTML = /*html*/`
    <header class="flex justify-between items-center w-full px-md md:px-lg h-16 fixed top-0 left-0 z-50 bg-primary border-b border-white/5 shadow-md">
        <div class="text-base md:text-h3 font-bold text-secondary-fixed-dim truncate max-w-[60%] md:max-w-none">${battleMode}</div>
        <div class="text-[10px] md:text-label-sm font-bold text-on-primary-container/60 uppercase tracking-widest whitespace-nowrap">${subjectId.replace('_', ' ')} Arena</div>
    </header>

    <main class="relative min-h-screen w-full flex flex-col items-center justify-center px-gutter bg-primary pt-16 pb-32 md:overflow-hidden">
        <div class="relative z-10 w-full max-w-4xl flex flex-col items-center">
            <div class="mb-xl flex flex-col items-center">
                <div class="relative flex items-center justify-center w-24 h-24 md:w-32 md:h-32 mb-md md:mb-lg">
                    <div class="absolute w-full h-full rounded-full border-2 border-secondary-fixed-dim pulse-ring animate-ping opacity-20"></div>
                    <div class="absolute w-16 h-16 md:w-24 md:h-24 rounded-full border border-secondary-fixed-dim/40 pulse-placeholder"></div>
                    <div class="absolute w-12 h-12 md:w-20 md:h-20 rounded-full bg-secondary-fixed-dim/10 flex items-center justify-center shadow-[0_0_20px_rgba(0,218,243,0.15)]">
                        <span class="material-symbols-outlined text-secondary-fixed-dim text-[32px] md:text-[48px]" id="spinner-icon">manage_search</span>
                    </div>
                </div>
                <h1 class="text-xl sm:text-2xl md:text-h1 font-bold text-center text-white mb-xs animate-pulse" id="queue-status-text">Searching for an opponent...</h1>
                <p class="text-[11px] md:text-label-sm font-medium text-secondary-fixed-dim/80 tracking-widest uppercase" id="queue-sub-status">LOBBY MATCHMAKING ACTIVE</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-md md:gap-lg w-full items-center px-sm md:px-md">
                
                <div class="md:col-span-5 glass-panel p-md md:p-lg rounded-xl flex items-center gap-md transform hover:-translate-y-1 transition-all duration-300 border border-white/5">
                    <div class="w-16 h-16 md:w-24 md:h-24 rounded-lg border-2 border-secondary-fixed-dim bg-secondary-fixed-dim/10 flex items-center justify-center font-black text-white text-base md:text-xl flex-shrink-0 tracking-wider">
                        ${p1Initials}
                    </div>
                    <div class="flex-grow min-w-0">
                        <span class="text-[10px] md:text-label-sm text-secondary-fixed-dim bg-secondary-fixed-dim/10 px-sm py-0.5 rounded-full mb-xs inline-block">PLAYER 01 (YOU)</span>
                        <h2 class="text-base md:text-h3 font-bold text-white leading-tight truncate">${p1Name}</h2>
                        <p class="text-[11px] md:text-label-sm text-on-primary-container/80">${p1Elo} ARENA ELO</p>
                    </div>
                </div>

                <div class="md:col-span-2 flex flex-col items-center justify-center relative h-12 md:h-full">
                    <div class="hidden md:block absolute h-32 w-px bg-gradient-to-b from-transparent via-secondary-fixed-dim/30 to-transparent"></div>
                    <div class="z-10 bg-primary border-2 border-secondary-fixed-dim text-secondary-fixed-dim px-sm py-xs md:px-md md:py-sm font-bold rounded-full italic text-base md:text-xl shadow-[0_0_20px_rgba(0,218,243,0.3)]">VS</div>
                </div>

                <div class="md:col-span-5" id="opponent-card-slot">
                    <div class="glass-panel p-md md:p-lg rounded-xl flex items-center gap-md border border-dashed border-secondary-fixed-dim/30 backdrop-blur-sm animate-pulse">
                        <div class="w-16 h-16 md:w-24 md:h-24 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 overflow-hidden relative">
                            <span class="material-symbols-outlined text-secondary-fixed-dim/30 text-3xl md:text-4xl">person_search</span>
                        </div>
                        <div class="flex-grow space-y-xs md:space-y-sm">
                            <div class="h-3 md:h-4 w-3/4 bg-white/10 rounded-full"></div>
                            <div class="h-2.5 md:h-3 w-1/2 bg-white/5 rounded-full"></div>
                            <div class="h-2.5 md:h-3 w-2/3 bg-white/5 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-lg md:mt-xl flex flex-col items-center">
                <button id="cancel-queue-btn" class="bg-secondary-fixed-dim text-primary font-button text-sm md:text-button px-lg py-sm md:px-xl md:py-md rounded-lg flex items-center gap-sm hover:scale-105 active:scale-95 cursor-pointer transition-all shadow-lg font-semibold">
                    <span class="material-symbols-outlined text-base">cancel</span>
                    Cancel Matchmaking
                </button>
                <p class="mt-sm font-label-sm text-[11px] md:text-label-sm text-on-primary-container/60 italic" id="eta-text">Synchronizing peer groups...</p>
            </div>
        </div>

        <footer class="fixed bottom-4 md:bottom-6 max-w-2xl px-md flex justify-center z-10">
            <div class="glass-panel p-sm md:p-lg rounded-xl w-full flex items-center gap-sm md:gap-lg border-l-4 border-l-secondary-fixed-dim bg-[#070b0d]/60 backdrop-blur-md border border-white/5">
                <div class="p-xs sm:p-sm bg-secondary-fixed-dim/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span class="material-symbols-outlined text-secondary-fixed-dim text-xl md:text-2xl">lightbulb</span>
                </div>
                <div class="flex-1 min-w-0">
                    <h4 class="text-[10px] md:text-label-sm text-secondary-fixed-dim font-bold uppercase mb-xs tracking-wider">Did you know?</h4>
                    <p class="text-xs sm:text-sm md:text-body-md text-white/90 leading-normal transition-opacity duration-500 line-clamp-3 md:line-clamp-none" id="fun-fact">${facts[0]}</p>
                </div>
            </div>
        </footer>
    </main>
  `;

  // DOM Pointers
  const queueStatusText = target.querySelector("#queue-status-text");
  const queueSubStatus = target.querySelector("#queue-sub-status");
  const opponentCardSlot = target.querySelector("#opponent-card-slot");
  const spinnerIcon = target.querySelector("#spinner-icon");
  const etaText = target.querySelector("#eta-text");

  /**
   * 🔌 REAL-TIME EVENT ENGINE HOOKS
   */
  if (window.socket && window.socket.connected) {

    window.socket.on("pvp:queueJoinedSuccess", (data) => {
      console.log("📡 Queue registration successful:", data);
    });

    // ⚡ FIXED EVENT NAME: Now perfectly matching the backend's emmission event string
    window.socket.on("pvp:matchReady", (matchData) => {
      console.log("⚡ MATCH CONFIRMED BY GAME ENGINE:", matchData);

      // Extract enemy object from participants pool matching your exact backend fullRoster fields
      const opponentData = matchData.players.find(p => p.userId !== localProfile.id) || { name: "Chidozie Opponent" };
      const opponentInitials = opponentData.name.slice(0, 2).toUpperCase();

      // Update text states to simulate successful lock-on sequence
      if (queueStatusText) queueStatusText.innerText = "Match Confirmed!";
      if (queueSubStatus) queueSubStatus.innerText = "ALLOCATING VIRTUAL ARENA ENVIRONMENT";
      if (spinnerIcon) spinnerIcon.innerText = "swords";
      if (etaText) etaText.innerText = "Loading assets...";

      // Replace the placeholder slot with the dynamic initials card layout
      if (opponentCardSlot) {
        opponentCardSlot.innerHTML = /*html*/`
          <div class="glass-panel p-md md:p-lg rounded-xl flex items-center gap-md border border-secondary-fixed-dim shadow-[0_0_20px_rgba(0,218,243,0.15)] animate-bounce">
              <div class="w-16 h-16 md:w-24 md:h-24 rounded-lg overflow-hidden border-2 border-secondary-fixed-dim bg-secondary-fixed-dim/20 flex items-center justify-center text-white font-black uppercase text-xl tracking-wider">
                  ${opponentInitials}
              </div>
              <div class="flex-grow min-w-0">
                  <span class="text-[10px] md:text-label-sm text-secondary-fixed-dim bg-secondary-fixed-dim/20 px-sm py-0.5 rounded-full mb-xs inline-block">OPPONENT FOUND</span>
                  <h2 class="text-base md:text-h3 font-bold text-white leading-tight truncate">${opponentData.name}</h2>
                  <p class="text-[11px] md:text-label-sm text-on-primary-container/80">READY TO CLASH</p>
              </div>
          </div>
        `;
      }

      // Cleanup listeners to avoid duplication loops across page cycles
      window.socket.off("pvp:queueJoinedSuccess");
      window.socket.off("pvp:matchReady");

      const normalizedModeRoute = matchData.mode.toLowerCase(); 
      const activeGameUrl = `/battle/${subjectId}/${normalizedModeRoute}/game?room=${matchData.roomId}`;

      console.log(`🚀 Routing payload stream straight to active arena node: [${activeGameUrl}]`);

      // Sync perfectly with your backend's 3-second (4000ms) buffering timeout block
      setTimeout(() => {
        window.router.navigate(activeGameUrl);
      }, 2000);
    });
  }

  // Fact looping ticker logic
  let factIndex = 0;
  const factElement = target.querySelector('#fun-fact');
  if (factElement) {
    factElement.style.transition = 'opacity 0.5s ease-in-out';
    activeFactIntervalId = setInterval(() => {
      factIndex = (factIndex + 1) % facts.length;
      if (factElement) factElement.innerText = facts[factIndex];
    }, 8000);
  }

  // ↩️ Handle Queue Escape Route (Updates to "pvp:cancelQueue")
  const cancelBtn = target.querySelector("#cancel-queue-btn");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      if (activeFactIntervalId) clearInterval(activeFactIntervalId);

      if (window.socket && window.socket.connected) {
        window.socket.emit("pvp:cancelQueue", {
          mode: mode.toUpperCase(),
          subject: subjectId.toUpperCase()
        });

        window.socket.off("pvp:queueJoinedSuccess");
        window.socket.off("pvp:matchStarted");
      }

      window.router.navigate(`/battle/${subjectId}`);
    });
  }
};