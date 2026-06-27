import Chart from 'chart.js/auto';

/**
 * Sub-components for the Performance Analytics Page
 */

export const AnalyticsHeader = (userProfile) => /*html*/ `
  <header class="fixed top-0 right-0 left-0 md:left-20 h-16 glass-header bg-surface/80 z-40 flex items-center justify-between px-xl border-b border-outline-variant/30">
    <h1 class="font-h2 text-h2 text-primary">Performance Analytics</h1>
    <div class="flex items-center gap-6">
      <div class="hidden lg:flex items-center gap-4">
        <a class="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="/library" onclick="event.preventDefault(); window.router.navigate('/library')">Library</a>
        <a class="text-on-surface-variant hover:text-primary transition-colors text-body-md" href="/analytics" onclick="event.preventDefault(); window.router.navigate('/analytics')">Analytics</a>
      </div>
      <div class="flex items-center gap-3">
        <button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
          <span class="material-symbols-outlined">notifications</span>
        </button>
        <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-[11px] font-black border border-outline-variant uppercase">
          ${userProfile.name ? userProfile.name.slice(0, 2) : "CD"}
        </div>
      </div>
    </div>
  </header>
`;

export const XPEngineCard = (xp) => /*html*/ `
  <div class="light-card p-6 rounded-lg flex flex-col justify-between bg-white border border-outline-variant/30">
    <div class="flex justify-between items-start mb-4">
      <span class="text-xs font-bold uppercase tracking-widest text-on-surface-variant">XP Engine</span>
      <span class="bg-primary-container text-white px-2 py-0.5 rounded text-xs font-bold">LVL ${xp.level}</span>
    </div>
    <div class="space-y-2">
      <div class="flex justify-between text-sm">
        <span class="font-semibold text-text-main">${xp.current.toLocaleString()} Total XP</span>
        <span class="text-on-surface-variant">${xp.toNext} XP to Next Tier</span>
      </div>
      <div class="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden">
        <div class="h-full bg-primary" style="width: ${xp.progress}%"></div>
      </div>
    </div>
  </div>
`;

export const EloRatingCard = (elo) => /*html*/ `
  <div class="light-card p-6 rounded-lg flex items-center gap-4 bg-white border border-outline-variant/30">
    <div class="w-12 h-12 rounded-lg bg-primary-fixed/30 flex items-center justify-center border border-primary/10">
      <span class="material-symbols-outlined text-primary">military_tech</span>
    </div>
    <div>
      <div class="flex items-center gap-2">
        <span class="text-2xl font-bold tracking-tight text-text-main">${elo.rating}</span>
        <span class="text-xs font-medium text-emerald-achievement">+12 today</span>
      </div>
      <p class="text-on-surface-variant text-sm">
        Arena Matchmaking ELO • <span class="text-primary font-bold">Silver Tier</span>
      </p>
    </div>
  </div>
`;

export const EngagementCard = (streak) => /*html*/ `
  <div class="light-card p-6 rounded-lg flex items-center gap-4 border-l-4 border-amber-motivation bg-white border-y border-r border-outline-variant/30">
    <div class="w-12 h-12 rounded-full bg-amber-motivation/10 flex items-center justify-center">
      <span class="material-symbols-outlined text-amber-motivation" style="font-variation-settings: 'FILL' 1">local_fire_department</span>
    </div>
    <div>
      <p class="text-2xl font-bold tracking-tight text-text-main">${streak}-Day Activity</p>
      <p class="text-on-surface-variant text-sm font-medium">Active Engagement Flow</p>
    </div>
  </div>
`;

export const TopicMastery = (skills) => /*html*/ `
  <section class="col-span-12 lg:col-span-5 light-card p-8 rounded-lg bg-white border border-outline-variant/30">
    <div class="flex items-center justify-between mb-8">
      <h3 class="text-xl font-h3 font-bold text-primary">Granular Topic Mastery</h3>
      <span class="material-symbols-outlined text-on-surface-variant cursor-pointer">more_horiz</span>
    </div>
    <div class="space-y-6">
      ${skills.map(skill => /*html*/ `
        <div class="group">
          <div class="flex justify-between items-end mb-2">
            <div>
              <h4 class="font-bold text-text-main">${skill.title}</h4>
              <span class="text-[10px] uppercase font-bold tracking-widest px-2 rounded ${skill.statusClass}">${skill.level}</span>
            </div>
            <span class="${skill.textClass} font-bold">${skill.percent}%</span>
          </div>
          <div class="flex items-center gap-4">
            <div class="flex-1 h-2 bg-surface-container-highest rounded-full overflow-hidden">
              <div class="h-full ${skill.bgClass}" style="width: ${skill.percent}%"></div>
            </div>
            ${skill.percent < 70 ? 
              /*html*/`<button onclick="window.router.navigate('/battle')" class="bg-primary text-white px-3 py-1 rounded-md text-xs font-bold hover:bg-primary/90 transition-all shadow-sm cursor-pointer">Train</button>` :
              /*html*/`<button onclick="window.router.navigate('/battle')" class="text-primary p-1 hover:bg-primary/5 rounded transition-all cursor-pointer"><span class="material-symbols-outlined text-[18px]">bolt</span></button>`
            }
          </div>
        </div>
      `).join('')}
    </div>
  </section>
`;

export const ActivityVelocity = () => /*html*/ `
  <section class="col-span-12 lg:col-span-7 light-card p-8 rounded-lg bg-white border border-outline-variant/30">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h3 class="text-xl font-h3 font-bold text-primary">Activity Velocity Feed</h3>
        <p class="text-on-surface-variant text-sm font-medium">Engagement frequency over last 4 weeks</p>
      </div>
    </div>
    <div class="h-64 relative mt-10">
      <canvas id="activityChart"></canvas>
    </div>
  </section>
`;

export const RoadmapSuggestion = (item) => /*html*/ `
  <div onclick="window.router.navigate('/battle')" class="light-card p-6 rounded-lg border-t-2 ${item.borderClass} bg-white border-x border-b border-outline-variant/30 hover:bg-surface-container-low transition-all cursor-pointer group">
    <div class="flex justify-between items-start mb-4">
      <span class="text-[10px] font-bold ${item.textClass} uppercase tracking-widest">${item.label}</span>
      <span class="material-symbols-outlined text-on-surface-variant group-hover:text-primary">arrow_outward</span>
    </div>
    <h4 class="font-bold text-lg mb-2 text-primary">${item.title}</h4>
    <p class="text-on-surface-variant text-sm mb-4 leading-relaxed">${item.description}</p>
    <div class="flex items-center justify-between pt-2 border-t border-surface-container-highest">
      <span class="text-xs font-semibold text-on-surface-variant">${item.meta}</span>
      <span class="text-xs font-bold text-primary">Boost: +${item.bp} XP</span>
    </div>
  </div>
`;

/**
 * Page Controller
 */
export const renderAnalytics = (target) => {
  const localProfile = JSON.parse(localStorage.getItem("nexus_user_profile") || "{}");

  const userData = {
    name: localProfile.name || "Collins Cadet",
    elo: localProfile.elo || 1080,
    xp: localProfile.xp || 12450
  };

  const xpStats = { level: 42, current: userData.xp, toNext: 550, progress: 85 };
  const eloStats = { rating: userData.elo };
  
  const skills = [
    { title: "Matrix Multiplication", level: "Expert", percent: 98.2, statusClass: "bg-emerald-achievement/10 text-emerald-achievement", textClass: "text-emerald-achievement", bgClass: "bg-emerald-achievement" },
    { title: "Linear Regression", level: "Needs Practice", percent: 64.5, statusClass: "bg-amber-motivation/10 text-amber-motivation", textClass: "text-on-surface-variant", bgClass: "bg-amber-motivation" },
    { title: "Data Structures", level: "Proficient", percent: 82.0, statusClass: "bg-surface-container-low text-on-surface-variant", textClass: "text-on-surface-variant", bgClass: "bg-primary" },
    { title: "Bayesian Statistics", level: "Novice", percent: 41.8, statusClass: "bg-surface-container-low text-on-surface-variant", textClass: "text-on-surface-variant", bgClass: "bg-surface-dim" }
  ];

  const roadmapItems = [
    { label: "Mastery Deficit Detected", title: "Linear Regression Foundations", description: "Bridge the 35.5% gap in model optimization techniques identified in your last session.", meta: "4 Modules • 2.5h", bp: 1500, borderClass: "border-amber-motivation", textClass: "text-amber-motivation" },
    { label: "Expansion Protocol", title: "Advanced Graph Theory", description: "You've mastered Basic Data Structures. Expand into network flow algorithms.", meta: "6 Modules • 4.0h", bp: 2200, borderClass: "border-primary/30", textClass: "text-on-surface-variant" },
    { label: "Arena Ready", title: "Competitive Math Lab", description: "Put your Expert Matrix Mastery to the test in the weekly Global Arena.", meta: "Live Session • Friday", bp: 5000, borderClass: "border-emerald-achievement", textClass: "text-emerald-achievement" }
  ];

  target.innerHTML = /*html*/ `
  <div class="md:ml-20 min-h-screen flex-1 flex flex-col">
    ${AnalyticsHeader(localProfile)}
    <div class="p-lg md:p-xl flex-1 max-w-7xl w-full mx-auto mt-16">
      <header class="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        ${XPEngineCard(xpStats)}
        ${EloRatingCard(eloStats)}
        ${EngagementCard(5)}
      </header>

      <div class="grid grid-cols-12 gap-6">
        ${TopicMastery(skills)}
        ${ActivityVelocity()}
        
        <section class="col-span-12 mt-4">
          <div class="flex items-center gap-2 mb-6">
            <span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1">auto_awesome</span>
            <h3 class="text-xl font-h3 font-bold text-primary">AI Learning Roadmap Suggestions</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${roadmapItems.map(item => RoadmapSuggestion(item)).join('')}
          </div>
        </section>
      </div>
    </div>
  </div>
  `;

  const ctx = document.getElementById('activityChart');
  if (ctx) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Week 01', 'Week 02', 'Week 03', 'Week 04'],
        datasets: [{
          data: [5, 12, 10, 18],
          borderColor: '#004ac6',
          backgroundColor: (context) => {
            const chart = context.chart;
            const { ctx, chartArea } = chart;
            if (!chartArea) return null;
            const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(0, 'rgba(0, 74, 198, 0.2)');
            gradient.addColorStop(1, 'rgba(0, 74, 198, 0)');
            return gradient;
          },
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#44474e', font: { weight: 'bold', size: 10 } } },
          y: { display: false, beginAtZero: true }
        }
      }
    });
  }
};