// Global reference pointer context to clear active match loops safely on unmount
let activeMatchCountdownId = null;

const lockNavigationFailSafe = (e) => {
  e.preventDefault();
  // Modern browsers require setting returnValue to an empty string to prompt the security dialog
  e.returnValue = ""; 
};

/**
 * 🎮 MAIN PAGE CONTROLLER
 */
export const renderFlashClash = async (target, subjectId = "general") => {
  // Clear any dangling intervals running from previous view instances instantly
  if (activeMatchCountdownId) {
    clearInterval(activeMatchCountdownId);
    activeMatchCountdownId = null;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const roomId = urlParams.get("room");

  const formattedSubject = subjectId.replace(/_/g, " ").toUpperCase();
  const localProfile = JSON.parse(
    localStorage.getItem("nexus_user_profile") || "{}",
  );

  // State context variables
  let currentQuestionId = null;
  let hasAnsweredCurrentRound = false;
  let roundStartTime = null;

  // Render initial frame skeleton matching your exact styles
  target.innerHTML = /*html*/ `
    <div class="bg-tertiary text-on-surface font-body-md min-h-screen flex flex-col overflow-x-hidden select-none relative w-full">
      
      <header class="bg-tertiary backdrop-blur-md shadow-lg flex justify-between items-center w-full px-md md:px-lg h-16 fixed top-0 left-0 z-50 border-b border-white/5">
        <div class="text-xl md:text-h3 font-bold text-secondary-fixed-dim tracking-tight">Flash Clash</div>
        <div class="flex items-center gap-sm md:gap-md">
          <span class="material-symbols-outlined text-secondary-fixed-dim">timer</span>
          <span class="text-xl md:text-h3 font-bold text-secondary-fixed-dim" id="match-timer-text">--s</span>
        </div>
        <div class="w-10"></div>
      </header>

      <div class="fixed top-16 left-0 w-full h-1.5 bg-white/5 z-50">
        <div class="h-full bg-secondary-fixed-dim shadow-[0_0_8px_rgba(0,218,243,0.5)] transition-all linear" style="width: 100%" id="timer-bar"></div>
      </div>

      <main class="flex-grow pt-24 pb-32 px-md md:px-margin max-w-5xl mx-auto w-full flex flex-col items-center relative gap-md md:gap-xl">
        
        <div class="w-full flex justify-between items-center gap-sm md:gap-md">
          
          <div class="w-1/2 md:w-48 flex flex-col z-30">
            <div class="glass-panel p-sm md:p-md rounded-xl shadow-2xl border-l-4 border-secondary-fixed-dim relative overflow-hidden flex items-center gap-sm">
              <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-tertiary border border-white/10 flex items-center justify-center font-black text-white text-xs md:text-sm uppercase flex-shrink-0" id="p1-initials">
                --
              </div>
              <div class="min-w-0">
                <p class="text-[10px] md:text-xs font-semibold text-on-primary-container/60 uppercase tracking-wider truncate" id="p1-username">Loading...</p>
                <p class="text-base md:text-h3 font-bold text-white leading-none mt-0.5" id="p1-score">0</p>
              </div>
            </div>
          </div>

          <div class="w-1/2 md:w-48 flex flex-col z-30">
            <div class="glass-panel p-sm md:p-md rounded-xl shadow-2xl border-r-4 border-white/10 flex items-center justify-end gap-sm text-right">
              <div class="min-w-0">
                <p class="text-[10px] md:text-xs font-semibold text-on-primary-container/60 uppercase tracking-wider truncate" id="p2-username">Opponent</p>
                <p class="text-base md:text-h3 font-bold text-white leading-none mt-0.5" id="p2-score">0</p>
              </div>
              <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-tertiary border border-white/10 flex items-center justify-center font-black text-white/40 text-xs md:text-sm uppercase flex-shrink-0" id="p2-initials">
                VS
              </div>
            </div>
          </div>

        </div>

        <div class="w-full flex flex-col gap-md md:gap-lg z-20">
          
          <div class="bg-tertiary backdrop-blur-xl p-md md:p-xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 relative overflow-hidden">
            <div class="absolute -right-20 -top-20 w-64 h-64 bg-secondary-fixed-dim/10 rounded-full blur-[80px]"></div>
            <div class="absolute -left-20 -bottom-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
            
            <div class="flex justify-between items-center mb-md relative z-10">
              <span class="px-md py-0.5 bg-secondary-fixed-dim/20 text-secondary-fixed-dim rounded-full text-[10px] md:text-label-sm font-bold border border-secondary-fixed-dim/30">${formattedSubject}</span>
              <span class="text-on-surface-variant text-[11px] md:text-label-sm font-mono font-medium" id="round-counter">Round -- of --</span>
            </div>
            
            <h2 class="text-base sm:text-lg md:text-h2 font-bold mb-md text-white relative z-10 leading-snug" id="question-canvas-text">
              Establishing client-side real-time channels... Synchronizing match parameter parameters.
            </h2>
            
            <div class="p-sm md:p-md glass-panel rounded-xl flex items-center gap-sm md:gap-md relative z-10">
              <span class="material-symbols-outlined text-secondary-fixed-dim">stars</span>
              <p class="text-xs md:text-body-md text-on-surface-variant leading-relaxed">
                Round Bonus: Solve in under 3s for <span class="text-secondary-fixed-dim font-bold drop-shadow-[0_0_5px_rgba(0,218,243,0.4)]">Velocity Bonus</span>.
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-sm md:gap-md answer-options-grid" id="options-mount-grid">
            </div>
        </div>
      </main>

      <footer class="fixed bottom-0 left-0 w-full p-md flex justify-center items-center gap-lg bg-gradient-to-t from-black to-transparent pointer-events-none z-40">
        <div class="pointer-events-auto bg-tertiary backdrop-blur-xl px-lg md:px-xl py-sm rounded-full flex items-center gap-md md:gap-xl shadow-2xl border border-white/10">
          <div class="flex items-center gap-xs md:gap-sm group cursor-pointer" id="arena-chat-btn">
            <span class="material-symbols-outlined text-secondary-fixed-dim group-hover:scale-110 transition-transform">chat</span>
            <span class="text-[10px] md:text-label-sm font-bold text-secondary-fixed-dim uppercase tracking-widest">Quick Chat</span>
          </div>
          <div class="h-6 w-px bg-white/10"></div>
          <div id="forfeit-btn" class="flex items-center gap-xs md:gap-sm group cursor-pointer">
            <span class="material-symbols-outlined text-error group-hover:scale-110 transition-transform">flag</span>
            <span class="text-[10px] md:text-label-sm font-bold text-error uppercase tracking-widest">Forfeit</span>
          </div>
        </div>
      </footer>

      <div class="fixed inset-0 pointer-events-none z-[-1] opacity-20">
        <div class="absolute inset-0" style="background-image: radial-gradient(rgba(0, 218, 243, 0.1) 1px, transparent 1px); background-size: 40px 40px;"></div>
      </div>
    </div>
  `;

  // UI Pointer Captures
  const countdownText = target.querySelector("#match-timer-text");
  const timerBar = target.querySelector("#timer-bar");
  const p1Username = target.querySelector("#p1-username");
  const p1Initials = target.querySelector("#p1-initials");
  const p1Score = target.querySelector("#p1-score");
  const p2Username = target.querySelector("#p2-username");
  const p2Initials = target.querySelector("#p2-initials");
  const p2Score = target.querySelector("#p2-score");
  const questionCanvasText = target.querySelector("#question-canvas-text");
  const roundCounter = target.querySelector("#round-counter");
  const optionsMountGrid = target.querySelector("#options-mount-grid");

  /**
   * ⏱️ SYNCHRONIZED COUNTDOWN CLOCK ENGINE
   */
  const startVisualCountdownClock = (secondsLimit) => {
    if (activeMatchCountdownId) clearInterval(activeMatchCountdownId);

    let timeRemainingMs = secondsLimit * 1000;
    const totalMs = secondsLimit * 1000;

    activeMatchCountdownId = setInterval(() => {
      timeRemainingMs -= 100;
      const percentage = (timeRemainingMs / totalMs) * 100;

      if (countdownText)
        countdownText.innerText = `${Math.ceil(timeRemainingMs / 1000)}s`;
      if (timerBar) {
        timerBar.style.width = `${Math.max(0, percentage)}%`;
        timerBar.style.backgroundColor =
          percentage < 35 ? "#ef4444" : "var(--color-secondary-fixed-dim)";
      }

      if (timeRemainingMs <= 0) {
        clearInterval(activeMatchCountdownId);
        if (countdownText) countdownText.innerText = "0s";
      }
    }, 100);
  };

  /**
   * 🔌 ENGINE EVENT STREAM LIFECYCLE LISTENERS
   */
  if (window.socket && window.socket.connected) {
    // 1. Initial Roster Setup configurations payload
    const localProfileId = localProfile.id;
    p1Username.innerText = localProfile.name || "Chinedu (You)";
    p1Initials.innerText = (localProfile.name || "CD")
      .slice(0, 2)
      .toUpperCase();

    // 2. Catch incoming fresh question nodes
    window.socket.on("pvp:nextQuestion", (data) => {
      // Activate the refresh block the absolute millisecond the first active round begins
      if (data.currentQuestionIndex === 0) {
        window.addEventListener("beforeunload", lockNavigationFailSafe);
      }

      console.log("📥 Next question node payload loaded:", data);

      currentQuestionId = data.question.id;
      hasAnsweredCurrentRound = false;
      roundStartTime = Date.now();

      // Dynamic match header telemetry sync
      if (roundCounter)
        roundCounter.innerText = `Question ${data.currentQuestionIndex + 1} of ${data.totalQuestions}`;
      if (questionCanvasText) questionCanvasText.innerText = data.question.text;

      // Map profiles if they aren't painted yet
      console.log(data.question.options);

      const opponentUser = [...Object.values(data.players)].find(
        (p) => p.userId !== localProfileId,
      );
      if (opponentUser) {
        if (p2Username) p2Username.innerText = opponentUser.name;
        if (p2Initials)
          p2Initials.innerText = opponentUser.name.slice(0, 2).toUpperCase();
      }

      const durationLimit = data.presetConfig?.secondsPerQuestion || 15;
      console.log(data.presetConfig);

      startVisualCountdownClock(durationLimit);

      if (optionsMountGrid) {
        optionsMountGrid.innerHTML = data.question.options
          .map(
            (option, idx) => /*html*/ `
          <button class="option-btn group glass-panel p-md md:p-lg rounded-xl hover:border-secondary-fixed-dim/60 hover:bg-white/5 transition-all duration-300 text-left flex items-center gap-md shadow-xl active:scale-[0.98] w-full border border-white/5" data-answer="${option}">
            <div class="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-white/10 flex items-center justify-center font-bold text-sm md:text-base text-on-tertiary group-hover:bg-secondary-fixed-dim group-hover:text-black transition-colors flex-shrink-0">
              ${String.fromCharCode(65 + idx)}
            </div>
            <span class="text-sm md:text-base font-medium text-on-primary group-hover:text-white truncate">${option.text}</span>
          </button>
        `,
          )
          .join("");

        // Attach action trigger handlers
        optionsMountGrid.querySelectorAll(".option-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (hasAnsweredCurrentRound) return;
            hasAnsweredCurrentRound = true;

            const chosenAnswer = btn.getAttribute("data-answer");
            const responseDeltaTime = Date.now() - roundStartTime;

            // Instantly transition local view state to selection focus accent borders
            btn.style.borderColor = "var(--color-secondary-fixed-dim)";
            btn.style.backgroundColor = "rgba(0, 218, 243, 0.05)";

            optionsMountGrid.querySelectorAll(".option-btn").forEach((b) => {
              if (b !== btn) b.style.opacity = "0.3";
            });

            // ⚡ EMIT packet payload directly to submitAnswer.ts middleware route
            window.socket.emit("pvp:submitAnswer", {
              roomId,
              questionId: currentQuestionId,
              answer: chosenAnswer,
              responseTime: responseDeltaTime,
            });
          });
        });
      }
    });

    // 3. Catch score and evaluation state validation responses from strategy broadcast stream loops
    window.socket.on("pvp:playerAnswered", (answeredPayload) => {
      console.log("📊 Evaluation broadcast caught:", answeredPayload);

      // Update real-time scoreboard node numbers instantly
      if (answeredPayload.userId === localProfileId) {
        if (p1Score) p1Score.innerText = answeredPayload.score;
      } else {
        if (p2Score) p2Score.innerText = answeredPayload.score;
      }
    });

    // 🏁 REAL-TIME MATCH TERMINATION BRIDGE
    window.socket.on("pvp:matchOver", (matchOverData) => {

      // strip away the lock rules so the router can navigate to the summary page smoothly!
      window.removeEventListener("beforeunload", lockNavigationFailSafe);
      console.log(
        "🏁 Match complete data packet arrived from backend:",
        matchOverData,
      );

      // Clean up game room memory tick counters instantly
      if (activeMatchCountdownId) {
        clearInterval(activeMatchCountdownId);
        activeMatchCountdownId = null;
      }

      // Detach gameplay socket tracks completely
      window.socket.off("pvp:nextQuestion");
      window.socket.off("pvp:playerAnswered");
      window.socket.off("pvp:matchOver");

      const playerScores = matchOverData.leaderboard.map((data) => data.score);
      console.log(matchOverData);
      
      const winnerId = matchOverData.leaderboard[0].userId;

      // Locate tracking identities
      const yourGameData = matchOverData.leaderboard.find(
        (data) => data.userId === localProfile.id,
      ) || { name: localProfile.name || "You", score: 0 };
      const enemyGameData = matchOverData.leaderboard.find(
        (data) => data.userId !== localProfile.id,
      ) || { name: "Challenger", score: 0 };

      // Resolve final game outcome criteria
      let derivedOutcome = "DRAW";
      let eloDeltaString = "0";

      if (yourGameData.score === enemyGameData.score) {
          derivedOutcome = "DRAW";
          eloDeltaString = "0";
        }
        else if (
          winnerId === localProfile.id ||
          yourGameData.score > enemyGameData.score
        ) {
          derivedOutcome = "VICTORY";
          eloDeltaString = "+16";
        } else
        {
          derivedOutcome = "DEFEAT";
          eloDeltaString = "-12";
        }
      

      // Construct a payload object that mirrors your telemetry code inputs exactly
      const summaryPayload = {
        modeId: "FLASH_CLASH",
        outcome: derivedOutcome,
        userEloChange: eloDeltaString,
        finalScore: yourGameData.score,
        players: [
          {
            isYou: true,
            name: yourGameData.name,
            score: yourGameData.score,
            progress: 100,
          },
          {
            isYou: false,
            name: enemyGameData.name,
            score: enemyGameData.score,
            progress: 100,
          },
        ],
        meta: { maxMultiplier: "2x" }, // Pass along your velocity multiplier parameters
      };

      // 💾 Cache this formatted payload into sessionStorage
      sessionStorage.setItem(
        "latest_arena_match_result",
        JSON.stringify(summaryPayload),
      );

      // Redirect into your view controller
      window.router.navigate(`/battle/${subjectId}/flash_clash/summary`);
    });
  }

  // Forfeit Escape handler parameters
  const forfeitBtn = target.querySelector("#forfeit-btn");
  if (forfeitBtn) {
    forfeitBtn.addEventListener("click", () => {
      if (
        confirm("Are you sure you want to forfeit this match and lose ELO?")
      ) {
        if (activeMatchCountdownId) clearInterval(activeMatchCountdownId);

        if (window.socket && window.socket.connected) {
          window.socket.off("pvp:nextQuestion");
          window.socket.off("pvp:playerAnswered");
        }
        window.router.navigate(`/battle/${subjectId}`);
      }
    });
  }
};
