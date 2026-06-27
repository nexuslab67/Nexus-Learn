/**
 * Sub-components for the Dashboard Page
 */

export const DashboardHeader = (user) => {
  // Gracefully handle extracting their first name from your schema's single "name" field string
  const firstName = user.name ? user.name.split(" ")[0] : "Cadet";

  return /*html*/ `
    <header class="h-20 flex items-center justify-between px-lg md:px-xl sticky top-0 bg-background/80 backdrop-blur-md z-40">
      <div class="flex items-center gap-md">
        <h1 class="font-h2 text-h2 text-on-background">Welcome back, ${firstName}</h1>
        <span class="hidden md:inline-flex px-3 py-1 bg-surface-container rounded-full text-label-sm text-primary font-medium italic">
          Ready for today's challenge?
        </span>
      </div>
      <div class="flex items-center gap-lg">
        <div class="flex items-center gap-sm pl-md">
          <div class="text-right hidden sm:block mr-2">
            <p class="font-label-sm text-on-surface leading-none">${user.name}</p>
            <p class="text-[12px] text-secondary font-bold uppercase tracking-wider mt-1">RANK ELO: ${user.elo}</p>
          </div>
          <div class="w-10 h-10 rounded-full border-2 border-secondary-container bg-primary flex items-center justify-center text-white text-xs font-black">
            ${firstName.slice(0, 2).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  `;
};

export const ProgressHero = (stats) => /*html*/ `
  <div class="lg:col-span-8 bg-surface-container-low rounded-xl p-xl shadow-sm border border-outline-variant/30 flex flex-col md:flex-row items-center gap-xl relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-secondary-container/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
    <div class="relative z-10 flex-1">
      <span class="text-secondary font-label-sm text-label-sm tracking-widest uppercase">Overview</span>
      <h2 class="font-h1 text-h1 mt-sm text-primary leading-tight">Current Progress</h2>
      <p class="font-body-lg text-body-lg text-on-surface-variant mt-4">${stats.message}</p>
      <div class="flex gap-md mt-lg">
        <div class="flex flex-col">
          <span class="text-h3 font-h3 text-primary">${stats.done}</span>
          <span class="text-label-sm text-on-surface-variant">Modules Completed</span>
        </div>
        <div class="w-px h-10 bg-outline-variant/50"></div>
        <div class="flex flex-col">
          <span class="text-h3 font-h3 text-primary">${stats.xpEarned} XP</span>
          <span class="text-label-sm text-on-surface-variant">Total Gamification Experience</span>
        </div>
      </div>
    </div>
    <div class="relative z-10 shrink-0">
      <div class="relative w-48 h-48">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <circle class="text-outline-variant/20 stroke-current" cx="50" cy="50" fill="transparent" r="42" stroke-width="8"></circle>
          <circle class="text-secondary-container stroke-current progress-ring__circle" cx="50" cy="50" fill="transparent" r="42" stroke-linecap="round" stroke-width="8" style="stroke-dasharray: 263.89; stroke-dashoffset: ${263.89 - (263.89 * stats.percent / 100)}"></circle>
        </svg>
        <div class="absolute inset-0 flex flex-col items-center justify-center">
          <span class="text-h2 font-h2 text-primary">${stats.percent}%</span>
          <span class="text-label-sm text-on-surface-variant">Target Cap</span>
        </div>
      </div>
    </div>
  </div>
`;

export const NextLessonCard = (lesson) => /*html*/ `
  <div class="lg:col-span-4 bg-primary-container text-white rounded-xl p-lg shadow-sm flex flex-col justify-between group overflow-hidden relative">
    <div class="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tr from-secondary-container/20 to-transparent pointer-events-none"></div>
    <div>
      <div class="flex justify-between items-start mb-lg">
        <div class="p-2 bg-white/10 rounded-lg">
          <span class="material-symbols-outlined text-secondary-container" style="font-variation-settings: 'FILL' 1">play_circle</span>
        </div>
        <span class="bg-secondary-container/20 text-secondary-container text-[10px] px-2 py-1 rounded-full border border-secondary-container/30">NEXT UP</span>
      </div>
      <h3 class="font-h3 text-h3 leading-tight mb-sm">${lesson.title}</h3>
      <p class="text-on-primary-container font-body-md text-sm">${lesson.module}</p>
    </div>
    <div class="mt-xl">
      <button onclick="window.location.href = '/battle'" class="w-full bg-secondary-container text-primary-container py-3 rounded-lg font-button text-button hover:bg-secondary-fixed-dim transition-colors flex items-center justify-center gap-2 cursor-pointer">
        Enter Arena Lobby
        <span class="material-symbols-outlined text-sm">arrow_forward</span>
      </button>
    </div>
  </div>
`;

export const ActiveBattles = (battles) => /*html*/ `
  <div class="lg:col-span-12 bg-surface rounded-xl p-lg border border-outline-variant shadow-sm">
    <div class="flex items-center justify-between mb-lg">
      <h4 class="font-h3 text-h3 text-primary">Active Matchmaking Tracks</h4>
      <button onclick="window.location.href = '/battle'" class="text-secondary font-button text-sm hover:underline cursor-pointer">Launch Match</button>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-md">
      ${battles.map(battle => /*html*/ `
        <div class="flex items-center gap-md p-md bg-surface-container-lowest rounded-lg border border-outline-variant/50">
          <div class="w-10 h-10 rounded bg-primary-container/10 flex items-center justify-center text-secondary">
            <span class="material-symbols-outlined">${battle.icon}</span>
          </div>
          <div>
            <p class="font-body-md text-body-md font-semibold text-primary">${battle.title}</p>
            <p class="text-[12px] text-on-surface-variant">${battle.time}</p>
          </div>
        </div>
      `).join('')}
    </div>
  </div>
`;

/**
 * Page Controller
 */
export const renderDashboard = (target) => {
  // Read authenticated session meta directly from local storage profile entries
  const localProfile = JSON.parse(localStorage.getItem("nexus_user_profile") || "{}");

  const userData = {
    name: localProfile.name || "Collins Cadet",
    elo: localProfile.elo || 1000,
    xp: localProfile.xp || 0
  };

  const progressStats = { 
    message: "You are currently tracked in active multiplayer configurations. Hit the Arena loops to advance stats metrics before evaluation bounds.", 
    done: 0, 
    xpEarned: userData.xp, 
    percent: 65 
  };
  
  const upcomingLesson = { title: "Ecosystem Arena Training", module: "Mode Option: SPRINT GRAND PRIX Selection Room" };
  const activeBattles = [
    { icon: 'bolt', title: 'Flash Clash Hub', time: 'Ready to launch • Instant matchmaking pool query' },
    { icon: 'groups', title: 'Co-op Battleground', time: 'Active deployment queue links available' }
  ];

  target.innerHTML = /*html*/ ` 
    ${DashboardHeader(userData)}
    <div class="p-lg md:p-xl flex-1 max-w-7xl w-full mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        ${ProgressHero(progressStats)}
        ${NextLessonCard(upcomingLesson)}
        ${ActiveBattles(activeBattles)}
      </div>
    </div>
  `;
};