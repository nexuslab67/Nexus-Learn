import { navigateTo } from "../router/router.js";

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
 * 📊 CONFIGURATIONS INDEX BY ARCHETYPE
 * Mapped to the premium gaming dark aesthetics of the Battle Hub.
 */
const modeConfigs = {
  flash_clash: {
    name: "Flash Clash (1v1)",
    description: "High-intensity asynchronous speed duel. Answer quickly before time runs out.",
    hasSections: false,
    hasSecondsPerQuestion: true,
    hasTotalQuestions: true,
    presets: [
      { name: "Bullet 10 | 10", label: "Ultra Speed", durationText: "10s per Q", qText: "10 Qs", timeVal: 10, qVal: 10, icon: "bolt", iconColor: "text-secondary-fixed-dim", stageType: "queue", modeId: "flash_clash" },
      { name: "Blitz 15 | 15", label: "Standard Rapid", durationText: "15s per Q", qText: "15 Qs", timeVal: 15, qVal: 15, icon: "speed", iconColor: "text-indigo-400", isPopular: true, stageType: "queue", modeId: "flash_clash" },
      { name: "Rapid 20 | 20", label: "Classical", durationText: "20s per Q", qText: "20 Qs", timeVal: 20, qVal: 20, icon: "schedule", iconColor: "text-emerald-400", stageType: "queue", modeId: "flash_clash" }
    ],
    defaults: { time: 15, questions: 15, stageType: "queue", modeId: "flash_clash" }
  },
  buzzer: {
    name: "Buzzer (First Strike)",
    description: "Reflex-based floor claiming. Buzz in first to claim the question and score points.",
    hasSections: false,
    hasSecondsPerQuestion: true,
    hasTotalQuestions: true,
    presets: [
      { name: "Bullet 15 | 10", label: "Fast Buzz", durationText: "15s per Q", qText: "10 Qs", timeVal: 15, qVal: 10, icon: "touch_app", iconColor: "text-orange-400", stageType: "queue", modeId: "buzzer" },
      { name: "Blitz 20 | 15", label: "Standard Arena", durationText: "20s per Q", qText: "15 Qs", timeVal: 20, qVal: 15, icon: "notifications_active", iconColor: "text-secondary-fixed-dim", isPopular: true, stageType: "queue", modeId: "buzzer" },
      { name: "Rapid 30 | 20", label: "Strategic", durationText: "30s per Q", qText: "20 Qs", timeVal: 30, qVal: 20, icon: "psychology", iconColor: "text-indigo-400", stageType: "queue", modeId: "buzzer" }
    ],
    defaults: { time: 20, questions: 15, stageType: "queue", modeId: "buzzer" }
  },
  sprint: {
    name: "Sprint Arenas",
    description: "High-velocity learning race. Solve as many questions as you can asynchronously before the layout timer expires.",
    hasSections: true,
    hasTotalDuration: true,
    defaults: { time: 120, questions: 999, stageType: "queue", modeId: "sprint_1v1" },
    sections: [
      {
        heading: "Sprint: Duel (1v1)",
        description: "Head-to-head speed race. Outrun a single opponent on the track canvas.",
        presets: [
          { name: "Speed Duel 60s", label: "60s Dash", durationText: "60s Quiz", qText: "Max Qs", timeVal: 60, qVal: 999, icon: "timer", iconColor: "text-rose-400", stageType: "queue", modeId: "sprint_1v1" },
          { name: "Speed Duel 120s", label: "Standard Race", durationText: "120s Quiz", qText: "Max Qs", timeVal: 120, qVal: 999, icon: "directions_run", iconColor: "text-secondary-fixed-dim", isPopular: true, stageType: "queue", modeId: "sprint_1v1" },
          { name: "Speed Duel 180s", label: "Marathon Run", durationText: "180s Quiz", qText: "Max Qs", timeVal: 180, qVal: 999, icon: "hourglass_empty", iconColor: "text-indigo-400", stageType: "queue", modeId: "sprint_1v1" }
        ]
      },
      {
        heading: "Sprint: Grand Prix (Multiplayer)",
        description: "Synchronized lobby racing. Challenge a full field of students to cross the finish line first.",
        presets: [
          { name: "Grand Prix 60s", label: "60s Dash", durationText: "60s Quiz", qText: "Max Qs", timeVal: 60, qVal: 999, icon: "timer", iconColor: "text-rose-400", stageType: "lobby", modeId: "sprint_grand_prix" },
          { name: "Grand Prix 120s", label: "Standard Grid", durationText: "120s Quiz", qText: "Max Qs", timeVal: 120, qVal: 999, icon: "groups", iconColor: "text-secondary-fixed-dim", isPopular: true, stageType: "lobby", modeId: "sprint_grand_prix" },
          { name: "Grand Prix 180s", label: "Marathon Grid", durationText: "180s Quiz", qText: "Max Qs", timeVal: 180, qVal: 999, icon: "trophy", iconColor: "text-emerald-400", stageType: "lobby", modeId: "sprint_grand_prix" }
        ]
      }
    ]
  },
  battle_royale: {
    name: "Battle Royale (Survival)",
    description: "Multi-player synchronized survival. The last student standing wins the crown.",
    hasSections: false,
    hasSecondsPerQuestion: true,
    hasTotalQuestions: true,
    presets: [
      { name: "Royale Short 15 | 20", label: "Short Match", durationText: "15s per Q", qText: "20 Qs", timeVal: 15, qVal: 20, icon: "swords", iconColor: "text-rose-400", stageType: "lobby", modeId: "battle_royale" },
      { name: "Royale Standard 20 | 30", label: "Standard Match", durationText: "20s per Q", qText: "30 Qs", timeVal: 20, qVal: 30, icon: "shield", iconColor: "text-secondary-fixed-dim", isPopular: true, stageType: "lobby", modeId: "battle_royale" },
      { name: "Royale Marathon 30 | 50", label: "Survival Run", durationText: "30s per Q", qText: "50 Qs", timeVal: 30, qVal: 50, icon: "workspace_premium", iconColor: "text-emerald-400", stageType: "lobby", modeId: "battle_royale" }
    ],
    defaults: { time: 20, questions: 30, stageType: "lobby", modeId: "battle_royale" }
  },
  pass_the_question: {
    name: "Pass the Question",
    description: "Round-robin hot-potato. Answer correctly or the question is passed as a bonus to the next player.",
    hasSections: false,
    hasSecondsPerQuestion: true,
    hasQuestionsPerPerson: true,
    presets: [
      { name: "Pass Blitz 4 | 15", label: "Speed Turns", durationText: "15s per Q", qText: "4 Qs/Pax", timeVal: 15, qVal: 4, icon: "sync", iconColor: "text-amber-400", stageType: "lobby", modeId: "pass_the_question" },
      { name: "Pass Standard 4 | 20", label: "Standard Arena", durationText: "20s per Q", qText: "4 Qs/Pax", timeVal: 20, qVal: 4, icon: "move_up", iconColor: "text-secondary-fixed-dim", isPopular: true, stageType: "lobby", modeId: "pass_the_question" },
      { name: "Pass Strategic 6 | 30", label: "Deep Play", durationText: "30s per Q", qText: "6 Qs/Pax", timeVal: 30, qVal: 6, icon: "layers", iconColor: "text-indigo-400", stageType: "lobby", modeId: "pass_the_question" }
    ],
    defaults: { time: 20, questions: 4, stageType: "lobby", modeId: "pass_the_question" }
  },
  coop: {
    name: "Co-op Arenas",
    description: "Team-based academic synergy. Sync your strengths with partners to tackle cross-disciplinary team challenges.",
    hasSections: true,
    hasSecondsPerQuestion: true,
    hasTotalQuestions: true,
    defaults: { time: 20, questions: 20, stageType: "lobby", modeId: "coop_2v2" },
    sections: [
      {
        heading: "Co-op: Duo Brackets (2v2)",
        description: "Classic tag-team synergy. Pair up with a buddy to take down an opposing duo.",
        presets: [
          { name: "Duo Blitz 15 | 15", label: "Quick Team", durationText: "15s per Q", qText: "15 Qs", timeVal: 15, qVal: 15, icon: "handshake", iconColor: "text-secondary-fixed-dim", stageType: "lobby", modeId: "coop_2v2" },
          { name: "Duo Standard 20 | 20", label: "Standard Match", durationText: "20s per Q", qText: "20 Qs", timeVal: 20, qVal: 20, icon: "group_add", iconColor: "text-primary-fixed-dim", isPopular: true, stageType: "lobby", modeId: "coop_2v2" },
          { name: "Duo Tactical 30 | 30", label: "Deep Strategy", durationText: "30s per Q", qText: "30 Qs", timeVal: 30, qVal: 30, icon: "hub", iconColor: "text-emerald-400", stageType: "lobby", modeId: "coop_2v2" }
        ]
      },
      {
        heading: "Co-op: Trios Arena (3v3)",
        description: "Three-way collective mind loops. Balance math, science, and computing specialists.",
        presets: [
          { name: "Trio Blitz 15 | 20", label: "Speed Brackets", durationText: "15s per Q", qText: "20 Qs", timeVal: 15, qVal: 20, icon: "diversity_3", iconColor: "text-secondary-fixed-dim", stageType: "lobby", modeId: "coop_3v3" },
          { name: "Trio Standard 20 | 30", label: "Ranked Trios", durationText: "20s per Q", qText: "30 Qs", timeVal: 20, qVal: 30, icon: "schema", iconColor: "text-indigo-400", stageType: "lobby", modeId: "coop_3v3" }
        ]
      },
      {
        heading: "Co-op: Mega Factions (4v4 & 5v5)",
        description: "Full classroom scale combat operations. Synchronized team pools fighting for control.",
        presets: [
          { name: "Squad Clash 20 | 40", label: "4v4 Battle", durationText: "20s per Q", qText: "40 Qs", timeVal: 20, qVal: 40, icon: "groups", iconColor: "text-primary-fixed-dim", stageType: "lobby", modeId: "coop_4v4" },
          { name: "Faction War 25 | 50", label: "5v5 Showdown", durationText: "25s per Q", qText: "50 Qs", timeVal: 25, qVal: 50, icon: "shield", iconColor: "text-rose-400", stageType: "lobby", modeId: "coop_5v5" }
        ]
      }
    ]
  }
};

/**
 * 🧱 SUB-COMPONENTS
 */
export const PresetHeader = (subject, modeName) => /*html*/ `
  <header class="fixed top-0 right-0 left-0 h-16 glass-header bg-[#070b0d]/80 z-40 flex items-center justify-between px-xl border-b border-white/5">
    <div class="flex items-center gap-md">
      <button class="p-2 rounded-full hover:bg-white/5 transition-colors mr-2 cursor-pointer flex items-center justify-center" id="back-btn">
        <span class="material-symbols-outlined text-white">arrow_back</span>
      </button> 
      <div class="flex flex-col">
        <span class="text-label-sm text-on-tertiary-container uppercase tracking-widest font-bold">${subject} Arena</span>
        <span class="font-h3 text-h3 text-secondary-fixed-dim">${modeName}</span>
      </div>
    </div>
    
    <div class="flex items-center gap-md">
      <div class="flex items-center gap-sm bg-white/5 px-md py-sm rounded-full border border-white/10">
        <span class="material-symbols-outlined text-secondary-fixed-dim text-[20px]">emoji_events</span>
        <span class="font-bold text-white">1,450 ELO</span>
      </div>
      <div class="w-10 h-10 rounded-full border-2 border-secondary-fixed-dim p-0.5 overflow-hidden">
        <img alt="User Avatar" class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWQNtvrGGEucNL4s3julCCuVuzYuUkQyKk1Oa9ouJOWx2P0qM3QP-874yzXfchJkFS3nZVKTPYCeROg5b4zfckXt5uggWoratop_u0PU93zzT7CdPYlkcMvK6opmp3Ptg9nTptw1mW-3D6F-r-WSJ2sb9eHFOu7-PYlLMTn0YQGK-xSzeBVf82peyJcR4JRTjp90oOSrmf6dGnU_YKWIT1PoC9TzZ1_gjy0GjDbSQeYeiQPVFXk-ee8rbWfQchx2iWaECicdffYGQ" />
      </div>
    </div>
  </header>
`;

export const PresetCard = (preset) => /*html*/ `
  <div 
    class="preset-card glass-card border border-white/5 p-lg rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
    data-time="${preset.timeVal}"
    data-q="${preset.qVal}"
    data-stage="${preset.stageType}"
    data-mode="${preset.modeId}"
  >
    <div class="absolute top-0 right-0 p-lg opacity-10 group-hover:opacity-20 transition-opacity">
      <span class="material-symbols-outlined text-[64px] text-white">${preset.icon}</span>
    </div>

    ${preset.isPopular ? `
      <div class="absolute top-3 right-3 bg-secondary-fixed-dim/10 text-secondary-fixed-dim text-[10px] font-bold px-2 py-0.5 rounded-full border border-secondary-fixed-dim/20 shadow-sm uppercase tracking-wider">
        POPULAR
      </div>
    ` : ""}
    
    <div class="relative z-10">
      <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
        <span class="material-symbols-outlined ${preset.iconColor} text-[28px]" style="font-variation-settings: 'FILL' 1">${preset.icon}</span>
      </div>
      <h3 class="font-h3 text-h3 text-white mb-xs group-hover:text-secondary-fixed-dim transition-colors">${preset.name}</h3>
      <p class="text-on-tertiary-container font-label-sm uppercase tracking-wider text-[11px]">${preset.label}</p>
    </div>
    
    <div class="mt-xl pt-lg border-t border-white/5 flex items-center justify-between text-sm relative z-10">
      <span class="text-white font-semibold">${preset.durationText}</span>
      <span class="text-on-tertiary-container font-medium">${preset.qText}</span>
    </div>
  </div>
`;

/**
 * 🎮 MAIN CONTROLLER
 */
export const renderPresetSelect = (target, subjectId, modeId) => {
  const config = modeConfigs[modeId];
  if (!config) {
    target.innerHTML = `<div class="p-xl text-center text-error bg-[#070b0d] min-h-screen flex items-center justify-center">Preset Configuration Mismatch: ${modeId} not found.</div>`;
    return;
  }

  const subjectName = resolveSubjectName(subjectId);

  let cardsGridLayout = "";
  if (config.hasSections) {
    cardsGridLayout = config.sections.map(sec => /*html*/`
      <div class="space-y-md">
        <div class="border-l-4 border-secondary-fixed-dim pl-sm">
          <h3 class="text-lg font-bold text-white tracking-tight">${sec.heading}</h3>
          <p class="text-xs text-on-tertiary-container">${sec.description}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          ${sec.presets.map(p => PresetCard(p)).join("")}
        </div>
      </div>
    `).join('<div class="h-px bg-white/5 my-xl"></div>');
  } else {
    cardsGridLayout = /*html*/`
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
        ${config.presets.map(p => PresetCard(p)).join("")}
      </div>
    `;
  }

  target.innerHTML = /*html*/ `
    <div class="bg-[#070b0d] text-white min-h-screen flex-grow flex flex-col relative pb-margin">
      ${PresetHeader(subjectName, config.name)}
      
      <main class="mt-16 p-lg md:p-xl flex-1 overflow-y-auto">
        <div class="max-w-[1200px] mx-auto space-y-xl pt-lg w-full">
          <section class="space-y-sm">
            <h2 class="font-h1 text-h1 text-white">Select Variation Preset</h2>
            <p class="text-body-lg text-on-tertiary-container max-w-2xl">${config.description}</p>
          </section>

          <div class="space-y-xl">${cardsGridLayout}</div>

          <section class="glass-card border border-white/5 rounded-2xl p-lg space-y-lg pt-xl border-t">
            <div class="flex items-center gap-sm pb-md border-b border-white/5">
              <span class="material-symbols-outlined text-secondary-fixed-dim text-[24px]">tune</span>
              <h3 class="text-xl font-bold text-white tracking-tight">Custom Match Parameters</h3>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-xl">
              ${config.hasSecondsPerQuestion ? /*html*/`
                <div class="space-y-sm">
                  <div class="flex justify-between font-label-sm font-bold text-sm">
                    <span class="text-white">Time Limit Per Question</span>
                    <span id="time-val-display" class="text-secondary-fixed-dim">15 Seconds</span>
                  </div>
                  <input type="range" id="time-slider" min="5" max="60" step="5" value="${config.defaults.time}" class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-secondary-fixed-dim" />
                  <p class="text-[12px] text-on-tertiary-container">Time allocated to solve each individual question.</p>
                </div>
              ` : ""}

              ${config.hasTotalDuration ? /*html*/`
                <div class="space-y-sm">
                  <div class="flex justify-between font-label-sm font-bold text-sm">
                    <span class="text-white">Total Match Duration</span>
                    <span id="time-val-display" class="text-secondary-fixed-dim">120 Seconds</span>
                  </div>
                  <input type="range" id="time-slider" min="30" max="300" step="30" value="${config.defaults.time}" class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-secondary-fixed-dim" />
                  <p class="text-[12px] text-on-tertiary-container">Overall timer for the whole exam. Unlocks unlimited speed run.</p>
                </div>
              ` : ""}

              ${config.hasTotalQuestions ? /*html*/`
                <div class="space-y-sm">
                  <div class="flex justify-between font-label-sm font-bold text-sm">
                    <span class="text-white">Total Questions Limit</span>
                    <span id="q-val-display" class="text-secondary-fixed-dim">15 Questions</span>
                  </div>
                  <input type="range" id="q-slider" min="5" max="50" step="5" value="${config.defaults.questions}" class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-secondary-fixed-dim" />
                  <p class="text-[12px] text-on-tertiary-container">The maximum pool of questions distributed in this round.</p>
                </div>
              ` : ""}

              ${config.hasQuestionsPerPerson ? /*html*/`
                <div class="space-y-sm">
                  <div class="flex justify-between font-label-sm font-bold text-sm">
                    <span class="text-white">Questions per Player</span>
                    <span id="q-val-display" class="text-secondary-fixed-dim">4 Questions</span>
                  </div>
                  <input type="range" id="q-slider" min="2" max="10" step="1" value="${config.defaults.questions}" class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-secondary-fixed-dim" />
                  <p class="text-[12px] text-on-tertiary-container">How many primary turns each user receives before round close.</p>
                </div>
              ` : ""}
              
              ${modeId.includes("sprint") ? /*html*/`
                <div class="flex flex-col justify-center bg-white/5 p-md rounded-xl border border-white/5 backdrop-blur-sm">
                  <div class="flex items-center gap-xs text-secondary-fixed-dim text-sm font-semibold">
                    <span class="material-symbols-outlined text-[18px]">all_inclusive</span>
                    Unlimited Questions Track
                  </div>
                  <p class="text-xs text-on-tertiary-container mt-xs">Sprint modes distribute questions continuously. The player cannot finish all questions before the timer runs out.</p>
                </div>
              ` : ""}
            </div>

            <div class="pt-lg border-t border-white/5 flex justify-end">
              <button id="play-btn" class="w-full md:w-auto px-xl py-md bg-secondary-fixed-dim border border-secondary-fixed-dim/50 text-[#000a1e] font-button rounded-xl hover:bg-transparent hover:text-secondary-fixed-dim transition-all flex items-center justify-center gap-md font-bold cursor-pointer">
                Start Matchmaking
                <span class="material-symbols-outlined">play_circle</span>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  `;

  // 🧮 Interactive DOM Reference Nodes
  const backBtn = target.querySelector("#back-btn");
  const cards = target.querySelectorAll(".preset-card");
  const playBtn = target.querySelector("#play-btn");
  const timeSlider = target.querySelector("#time-slider");
  const timeDisplay = target.querySelector("#time-val-display");
  const qSlider = target.querySelector("#q-slider");
  const qDisplay = target.querySelector("#q-val-display");

  let finalTime = config.defaults.time;
  let finalQuestions = config.defaults.questions;
  let finalStageType = config.defaults.stageType || "queue";
  let finalModeId = config.defaults.modeId || modeId;

  // Interactivity: Range Slider Handlers
  if (timeSlider && timeDisplay) {
    timeSlider.addEventListener("input", (e) => {
      finalTime = parseInt(e.target.value);
      timeDisplay.innerText = `${finalTime} Seconds`;
      cards.forEach(c => c.style.borderColor = "rgba(255, 255, 255, 0.05)");
    });
  }

  if (qSlider && qDisplay) {
    qSlider.addEventListener("input", (e) => {
      finalQuestions = parseInt(e.target.value);
      qDisplay.innerText = `${finalQuestions} Questions`;
      cards.forEach(c => c.style.borderColor = "rgba(255, 255, 255, 0.05)");
    });
  }

  // Interactivity: Card selection & Radial Mouse Effects matching BattleHub spec
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", x + "px");
      card.style.setProperty("--mouse-y", y + "px");
    });

    card.addEventListener("click", () => {
      cards.forEach(c => {
        c.style.borderColor = "rgba(255, 255, 255, 0.05)";
        c.style.boxShadow = "none";
      });

      // Select Highlighting using dynamic glow boundaries
      card.style.borderColor = "var(--color-secondary-fixed-dim)";
      card.style.boxShadow = "0 0 20px rgba(0, 218, 243, 0.15)";

      finalTime = parseInt(card.getAttribute("data-time"));
      finalQuestions = parseInt(card.getAttribute("data-q"));
      finalStageType = card.getAttribute("data-stage");
      finalModeId = card.getAttribute("data-mode");

      if (timeSlider && timeDisplay) {
        timeSlider.value = finalTime;
        timeDisplay.innerText = `${finalTime} Seconds`;
      }
      if (qSlider && qDisplay) {
        qSlider.value = finalQuestions;
        qDisplay.innerText = finalQuestions === 999 ? "Unlimited Qs" : `${finalQuestions} Questions`;
      }

      card.style.transform = "scale(0.97)";
      setTimeout(() => { card.style.transform = "none"; }, 100);
    });
  });

  // Action Launch Trigger
 // Action Launch Trigger
  playBtn.addEventListener("click", () => {
    const targetUrl = `/battle/${subjectId}/${finalModeId}/${finalStageType}?questions=${finalQuestions}&time=${finalTime}`;
    
    if (window.socket && window.socket.connected) {
      console.log(`🔌 Transmitting clean matchmaking payload structure...`);

      // 🔄 Map your variables into the uppercase keys expected by the backend
      const normalizedMode = finalModeId.toUpperCase(); // e.g., "flash_clash" -> "FLASH_CLASH"
      const normalizedSubject = subjectId.toUpperCase(); // e.g., "mathematics" -> "MATHEMATICS"

      const matchmakingPayload = {
        mode: normalizedMode,
        subject: normalizedSubject,
        presetConfig: {
          totalQuestions: finalQuestions,
          secondsPerQuestion: finalTime,
          durationPerQuiz: finalTime
        }
      };

      window.socket.emit("pvp:joinQueue", matchmakingPayload);
      console.log("✅ Matchmaking payload transmitted successfully:", matchmakingPayload);
    } else {
      console.error("❌ Critical Error: Live WebSocket Gateway is currently offline.");
    }

    navigateTo(targetUrl);
    window.dispatchEvent(new Event("popstate"));
  });

  backBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.history.back();
  });
};