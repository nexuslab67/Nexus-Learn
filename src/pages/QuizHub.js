import { navigateTo } from "../router/router.js";

/**
 * Sub-components for Quiz Selection Page
 */

export const QuizHubHeader = (user) => /*html*/ `
  <header class="fixed top-0 right-0 left-0 md:left-20 h-16 glass-header bg-background/80 z-40 flex items-center justify-between px-xl border-b border-outline-variant/30">  
  <h1 class="font-h2 text-h2 text-primary">Assessments Hub</h1>
    <div class="flex items-center gap-6">
      <div class="hidden lg:flex items-center gap-4">
        <a class="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="/library">Library</a>
        <a class="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="/analytics">Analytics</a>
      </div>
      <div class="flex items-center gap-3">
        <button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
          <span class="material-symbols-outlined">notifications</span>
        </button>
        <div class="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant">
          <img alt="User Avatar" class="w-full h-full object-cover" src="${user.avatar}" />
        </div>
      </div>
    </div>
  </header>
`;

export const SelectionCard = (card) => /*html*/ `
  <div class="relative group bg-white border border-outline-variant/50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
    <!-- Background glow design -->
    <div class="absolute -right-16 -top-16 w-48 h-48 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity ${card.glowColor}"></div>
    
    <div>
      <!-- Icon & Stats -->
      <div class="flex justify-between items-start mb-6">
        <div class="w-16 h-16 rounded-2xl ${card.iconBg} flex items-center justify-center ${card.iconColor} shadow-inner">
          <span class="material-symbols-outlined text-[32px]" style="font-variation-settings: 'FILL' 1">${card.icon}</span>
        </div>
        <span class="text-label-sm font-semibold uppercase tracking-widest ${card.badgeColor} ${card.badgeBg} px-3 py-1 rounded-full border ${card.badgeBorder}">${card.badgeText}</span>
      </div>

      <!-- Content -->
      <h3 class="font-h2 text-h2 text-primary leading-tight mb-3 group-hover:text-secondary transition-colors">${card.title}</h3>
      <p class="text-on-surface-variant font-body-lg text-body-lg mb-8 leading-relaxed">${card.description}</p>
    </div>

    <!-- CTA Button -->
    <div>
      <button id="${card.buttonId}" class="w-full py-4 rounded-xl font-button text-button shadow-md group-hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 ${card.btnClass}">
        ${card.btnText}
        <span class="material-symbols-outlined transition-transform group-hover:translate-x-1">${card.btnIcon}</span>
      </button>
    </div>
  </div>
`;

/**
 * Page Controller
 */
export const renderQuizHub = (target) => {
  const user = {
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWQNtvrGGEucNL4s3julCCuVuzYuUkQyKk1Oa9ouJOWx2P0qM3QP-874yzXfchJkFS3nZVKTPYCeROg5b4zfckXt5uggWoratop_u0PU93zzT7CdPYlkcMvK6opmp3Ptg9nTptw1mW-3D6F-r-WSJ2sb9eHFOu7-PYlLMTn0YQGK-xSzeBVf82peyJcR4JRTjp90oOSrmf6dGnU_YKWIT1PoC9TzZ1_gjy0GjDbSQeYeiQPVFXk-ee8rbWfQchx2iWaECicdffYGQ"
  };

  const cards = [
    {
      buttonId: "btn-cbt",
      icon: "laptop_mac",
      iconBg: "bg-indigo-500/10",
      iconColor: "text-indigo-600",
      glowColor: "bg-indigo-600",
      badgeText: "Formal assessment",
      badgeColor: "text-indigo-600",
      badgeBg: "bg-indigo-500/10",
      badgeBorder: "border-indigo-500/20",
      title: "Computer Based Test",
      description: "Take timed official mock examinations modeled directly after real exam conditions. Detailed performance statistics and reviews follow.",
      btnText: "Take CBT",
      btnIcon: "arrow_forward",
      btnClass: "bg-primary text-white hover:bg-primary/95",
    },
    {
      buttonId: "btn-battle",
      icon: "sports_kabaddi",
      iconBg: "bg-secondary-container/10",
      iconColor: "text-secondary",
      glowColor: "bg-secondary",
      badgeText: "Gamified multiplayer",
      badgeColor: "text-secondary",
      badgeBg: "bg-secondary-container/10",
      badgeBorder: "border-secondary-container/20",
      title: "PvP Battle Arena",
      description: "Compete real-time against other students in speed duels, buzzer rounds, or survival challenges. Earn ELO rewards and climb rankings.",
      btnText: "Enter Arena",
      btnIcon: "swords",
      btnClass: "bg-secondary text-white hover:bg-secondary/95 shadow-secondary/20",
    }
  ];

  target.innerHTML = /*html*/ `
    <div class="flex-grow flex flex-col relative pb-margin bg-background">
      ${QuizHubHeader(user)}
      
      <main class="mt-16 p-lg md:p-xl flex-1 flex flex-col justify-center max-w-5xl w-full mx-auto">
        <!-- Title Header -->
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span class="text-secondary font-semibold text-label-sm uppercase tracking-widest">Select Path</span>
          <h2 class="font-h1 text-h1 text-primary mt-2">Choose Your Assessment</h2>
          <p class="text-on-surface-variant font-body-lg text-body-lg mt-4">
            Practice for your academic milestone in a formal structured setting, or put your reflexes and skills to the test in the multiplayer battleground.
          </p>
        </div>

        <!-- Grid of choices -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter w-full pb-xl">
          ${cards.map(card => SelectionCard(card)).join('')}
        </div>
      </main>
    </div>
  `;

  // Attach handlers
  const cbtCardBtn = target.querySelector("#btn-cbt");
  const battleCardBtn = target.querySelector("#btn-battle");

  if (cbtCardBtn) {
    cbtCardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("/cbt");
      // Trigger link highlight update
      const customEvent = new Event("popstate");
      window.dispatchEvent(customEvent);
    });
  }

  if (battleCardBtn) {
    battleCardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("/battle/subject-select");
      // Trigger link highlight update
      const customEvent = new Event("popstate");
      window.dispatchEvent(customEvent);
    });
  }
};
