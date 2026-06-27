/**
 * Sub-components for the Battle Hub Page
 */

export const BattleHubHeader = (user) => /*html*/ `
  <header class="fixed top-0 right-0 left-0 h-16 glass-header bg-[#070b0d]/80 z-40 flex items-center justify-between px-xl border-b border-white/5">
  <div class="flex items-center gap-md">
   <button class="p-2 rounded-full hover:bg-surface-container/30 transition-colors mr-2 cursor-pointer"
    id="back">
    <span class="material-symbols-outlined text-white">arrow_back</span>
  </button> 

  <div class="hidden md:flex flex-col">
    <span class="text-label-sm text-on-tertiary-container uppercase tracking-widest font-bold">Current League</span>
    <span class="font-h3 text-h3 text-secondary-fixed-dim">Elite League</span>
  </div>
  </div>
  
    <div class="flex items-center gap-md">
      <div class="flex items-center gap-sm bg-white/5 px-md py-sm rounded-full border border-white/10">
        <span class="material-symbols-outlined text-secondary-fixed-dim text-[20px]" data-icon="emoji_events">emoji_events</span>
        <span class="font-bold text-white">${user.elo} ELO</span>
      </div>
      <div class="flex gap-sm">
        <button class="p-sm text-white hover:text-secondary-fixed-dim transition-colors">
          <span class="material-symbols-outlined" data-icon="notifications">notifications</span>
        </button>
      </div>
      <div class="w-10 h-10 rounded-full border-2 border-secondary-fixed-dim p-0.5 overflow-hidden">
        <img alt="User Avatar" class="w-full h-full object-cover rounded-full" src="${user.avatar}" />
      </div>
    </div>
  </header>
`;

export const BattleModeCard = (mode) => /*html*/ `
  <div class="glass-card ${mode.glowClass || ''} p-lg rounded-2xl flex flex-col group relative overflow-hidden">
    <div class="absolute top-0 right-0 p-lg opacity-10 group-hover:opacity-20 transition-opacity">
      <span class="material-symbols-outlined text-[64px]" data-icon="${mode.bgIcon}">${mode.bgIcon}</span>
    </div>
    <div class="flex justify-between items-start mb-md">
      <div class="w-12 h-12 rounded-xl ${mode.iconBgClass} flex items-center justify-center ${mode.iconColorClass}">
        <span class="material-symbols-outlined" data-icon="${mode.icon}">${mode.icon}</span>
      </div>
      <span class="text-label-sm font-bold ${mode.badgeColorClass} ${mode.badgeBgClass} px-md py-xs rounded-full border ${mode.badgeBorderClass}">${mode.eloReward}</span>
    </div>
    <h3 class="font-h3 text-h3 mb-sm text-white">${mode.title}</h3>
    <p class="text-on-tertiary-container text-body-md mb-lg">${mode.description}</p>
    <button class="mt-auto w-full py-md rounded-lg border ${mode.buttonBorderClass} ${mode.buttonTextClass} font-button ${mode.buttonHoverClass} transition-all" onclick="router.navigate(window.location.pathname + '/${mode.id}')">
      ${mode.actionLabel}
    </button>
  </div>
`;

export const BattleHubStats = (stats) => /*html*/ `
  <section class="mt-xl grid grid-cols-1 md:grid-cols-4 gap-md pt-xl border-t border-white/5">
    ${stats.map(stat => /*html*/ `
      <div class="flex flex-col items-center md:items-start">
        <span class="text-label-sm text-on-tertiary-container uppercase tracking-widest font-bold">${stat.label}</span>
        <span class="font-h2 text-h2 ${stat.valueClass || 'text-white'}">${stat.value}</span>
      </div>
    `).join('')}
  </section>
`;

/**
 * Page Controller
 */
export const renderBattleHub = (target) => {
  const user = {
    elo: "1,450",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWQNtvrGGEucNL4s3julCCuVuzYuUkQyKk1Oa9ouJOWx2P0qM3QP-874yzXfchJkFS3nZVKTPYCeROg5b4zfckXt5uggWoratop_u0PU93zzT7CdPYlkcMvK6opmp3Ptg9nTptw1mW-3D6F-r-WSJ2sb9eHFOu7-PYlLMTn0YQGK-xSzeBVf82peyJcR4JRTjp90oOSrmf6dGnU_YKWIT1PoC9TzZ1_gjy0GjDbSQeYeiQPVFXk-ee8rbWfQchx2iWaECicdffYGQ"
  };

  const modes = [
    {
      id: "flash_clash",
      glowClass: "cyber-glow-cyan",
      bgIcon: "bolt",
      iconBgClass: "bg-secondary-fixed-dim/20",
      iconColorClass: "text-secondary-fixed-dim",
      icon: "flash_on",
      badgeColorClass: "text-secondary-fixed-dim",
      badgeBgClass: "bg-secondary-fixed-dim/10",
      badgeBorderClass: "border-secondary-fixed-dim/20",
      eloReward: "+25 ELO",
      title: "Flash Clash (1v1)",
      description: "High-intensity speed duel. Beat your opponent by answering complex problems in under 5 seconds.",
      buttonBorderClass: "border-secondary-fixed-dim/50",
      buttonTextClass: "text-secondary-fixed-dim",
      buttonHoverClass: "hover:bg-secondary-fixed-dim hover:text-primary",
      actionLabel: "Matchmake"
    },
    {
      id: "battle_royale",
      glowClass: "cyber-glow-violet",
      bgIcon: "groups",
      iconBgClass: "bg-primary-fixed-dim/20",
      iconColorClass: "text-primary-fixed-dim",
      icon: "military_tech",
      badgeColorClass: "text-primary-fixed-dim",
      badgeBgClass: "bg-primary-fixed-dim/10",
      badgeBorderClass: "border-primary-fixed-dim/20",
      eloReward: "+40 ELO",
      title: "Battle Royale (Survival)",
      description: "Multi-player synchronized survival. The last student standing after 50 questions wins the crown.",
      buttonBorderClass: "border-primary-fixed-dim/50",
      buttonTextClass: "text-primary-fixed-dim",
      buttonHoverClass: "hover:bg-primary-fixed-dim hover:text-primary",
      actionLabel: "Join Lobby"
    },
    {
      id: "buzzer",
      glowClass: "cyber-glow-emerald",
      bgIcon: "touch_app",
      iconBgClass: "bg-secondary-container/20",
      iconColorClass: "text-secondary-container",
      icon: "notifications_active",
      badgeColorClass: "text-secondary-container",
      badgeBgClass: "bg-secondary-container/10",
      badgeBorderClass: "border-secondary-container/20",
      eloReward: "+20 ELO",
      title: "Buzzer (First Strike)",
      description: "Reflex-based floor claiming. Hit the buzzer first to earn the right to answer and claim points.",
      buttonBorderClass: "border-secondary-container/50",
      buttonTextClass: "text-secondary-container",
      buttonHoverClass: "hover:bg-secondary-container hover:text-primary",
      actionLabel: "Enter Arena"
    },
    {
      id: "pass_the_question",
      glowClass: "",
      bgIcon: "sync",
      iconBgClass: "bg-on-tertiary-container/20",
      iconColorClass: "text-on-tertiary-container",
      icon: "move_up",
      badgeColorClass: "text-on-tertiary-container",
      badgeBgClass: "bg-on-tertiary-container/10",
      badgeBorderClass: "border-on-tertiary-container/20",
      eloReward: "+15 ELO",
      title: "Pass the Question",
      description: "Round-robin strategy. Answer correctly to pass the burden of the next hard question to an opponent.",
      buttonBorderClass: "border-on-tertiary-container/50",
      buttonTextClass: "text-on-tertiary-container",
      buttonHoverClass: "hover:bg-on-tertiary-container hover:text-primary",
      actionLabel: "Queue Up"
    },
    {
      id: "coop",
      glowClass: "cyber-glow-cyan",
      bgIcon: "handshake",
      iconBgClass: "bg-secondary-fixed/20",
      iconColorClass: "text-secondary-fixed",
      icon: "group_add",
      badgeColorClass: "text-secondary-fixed",
      badgeBgClass: "bg-secondary-fixed/10",
      badgeBorderClass: "border-secondary-fixed/20",
      eloReward: "+30 ELO",
      title: "Co-op",
      description: "Team-based academic synergy. Sync your strengths with a partner to tackle cross-disciplinary challenges.",
      buttonBorderClass: "border-secondary-fixed/50",
      buttonTextClass: "text-secondary-fixed",
      buttonHoverClass: "hover:bg-secondary-fixed hover:text-primary",
      actionLabel: "Find Partner"
    },
    {
      id: "sprint",
      glowClass: "border-orange-500/20 hover:border-orange-500/40",
      bgIcon: "timer",
      iconBgClass: "bg-orange-500/20",
      iconColorClass: "text-orange-400",
      icon: "directions_run",
      badgeColorClass: "text-orange-400",
      badgeBgClass: "bg-orange-500/10",
      badgeBorderClass: "border-orange-500/20",
      eloReward: "+10 ELO",
      title: "Sprint",
      description: "Individual asynchronous race. Set your best time on a deck and challenge the global leaderboard.",
      buttonBorderClass: "border-orange-500/50",
      buttonTextClass: "text-orange-400",
      buttonHoverClass: "hover:bg-orange-500 hover:text-white",
      actionLabel: "Start Sprint"
    }
  ];

  const stats = [
    { label: "Total Battles", value: "0" },
    { label: "Win Rate", value: "68%", valueClass: "text-secondary-fixed-dim" },
    { label: "Global Rank", value: "#452", valueClass: "text-primary-fixed-dim" },
    { label: "Season Ends", value: "12d 4h" }
  ];

  target.innerHTML = /*html*/ `
    <div class="bg-tertiary text-white min-h-screen flex-grow flex flex-col relative pb-margin">
      ${BattleHubHeader(user)}
      <main class="mt-16 p-lg md:p-xl flex-1 overflow-y-auto">
        <div class="max-w-[1200px] mx-auto space-y-xl pt-lg">
          <!-- Header Section -->
          <section class="space-y-sm">
            <h2 class="font-h1 text-h1 text-white">PvP Battle Hub</h2>
            <p class="text-body-lg text-on-tertiary-container max-w-2xl">
              Select your arena. Prove your academic dominance across six
              high-intensity gamified study modules.
            </p>
          </section>
          <!-- Bento Grid for Battle Modes -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            ${modes.map(mode => BattleModeCard(mode)).join("")}
          </div>
          <!-- Footer Quick Stats -->
          ${BattleHubStats(stats)}
        </div>
      </main>
    </div>
  `;

  const bacKButton = document.querySelector("#back");

  // Attach card hover effect listeners
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", x + "px");
      card.style.setProperty("--mouse-y", y + "px");
    });
  });



  bacKButton.addEventListener("click", (e) => {
    e.preventDefault();

    router.navigate("/battle");
  });
};