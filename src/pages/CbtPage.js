/**
 * Sub-components for Computer Based Test Page
 */

export const CbtHeader = (user) => /*html*/ `
<header class="fixed top-0 right-0 left-0 h-16 glass-header bg-surface/80 z-40 flex items-center justify-between px-xl border-b border-outline-variant/30">
  <div class="flex items-center gap-4">
    <button class="p-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors mr-2 cursor-pointer"
      id="back">
      <span class="material-symbols-outlined">arrow_back</span>
    </button>
    <h1 class="font-h2 text-h2 text-primary">Computer Based Test (CBT)</h1>
  </div>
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

export const CbtStatCard = (stat) => /*html*/ `
  <div class="bg-white border border-outline-variant/30 rounded-2xl p-6 shadow-sm flex items-center gap-4">
    <div class="w-12 h-12 rounded-xl ${stat.iconBg} flex items-center justify-center ${stat.iconColor}">
      <span class="material-symbols-outlined text-[24px]" style="font-variation-settings: 'FILL' 1">${stat.icon}</span>
    </div>
    <div>
      <p class="text-[12px] text-on-surface-variant uppercase tracking-wider font-semibold">${stat.label}</p>
      <p class="text-h3 font-h3 text-primary mt-0.5">${stat.value}</p>
    </div>
  </div>
`;

export const CbtExamCard = (exam) => /*html*/ `
  <div class="bg-white border border-outline-variant/40 rounded-2xl p-6 shadow-sm hover:border-indigo-500 transition-all flex flex-col justify-between group">
    <div>
      <div class="flex justify-between items-start mb-4">
        <span class="bg-indigo-500/10 text-indigo-600 px-3 py-1 rounded text-label-sm font-semibold">${exam.category}</span>
        <div class="flex items-center gap-1 text-[12px] text-on-surface-variant font-medium">
          <span class="material-symbols-outlined text-[16px]">schedule</span>
          ${exam.duration} Min
        </div>
      </div>
      <h3 class="font-h3 text-h3 text-primary mb-2 group-hover:text-indigo-600 transition-colors leading-snug">${exam.title}</h3>
      <p class="text-on-surface-variant font-body-md text-sm mb-6">${exam.description}</p>
    </div>
    
    <div class="pt-4 border-t border-outline-variant/30 flex items-center justify-between">
      <div class="text-[12px] text-on-surface-variant font-medium">
        <span class="font-bold text-primary">${exam.questions}</span> Questions
      </div>
      <button class="px-5 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl font-button text-sm shadow-sm active:scale-95 transition-all flex items-center gap-1">
        Start Exam
        <span class="material-symbols-outlined text-sm">play_arrow</span>
      </button>
    </div>
  </div>
`;

/**
 * Page Controller
 */
export const renderCbtPage = (target) => {
  const user = {
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWQNtvrGGEucNL4s3julCCuVuzYuUkQyKk1Oa9ouJOWx2P0qM3QP-874yzXfchJkFS3nZVKTPYCeROg5b4zfckXt5uggWoratop_u0PU93zzT7CdPYlkcMvK6opmp3Ptg9nTptw1mW-3D6F-r-WSJ2sb9eHFOu7-PYlLMTn0YQGK-xSzeBVf82peyJcR4JRTjp90oOSrmf6dGnU_YKWIT1PoC9TzZ1_gjy0GjDbSQeYeiQPVFXk-ee8rbWfQchx2iWaECicdffYGQ"
  };

  const stats = [
    { label: "Completed Exams", value: "8 Tests", icon: "task_alt", iconBg: "bg-emerald-500/10", iconColor: "text-emerald-600" },
    { label: "Average Score", value: "84.5%", icon: "percent", iconBg: "bg-indigo-500/10", iconColor: "text-indigo-600" },
    { label: "Global Percentile", value: "92nd", icon: "bar_chart", iconBg: "bg-amber-500/10", iconColor: "text-amber-600" },
    { label: "Study Streak", value: "5 Days", icon: "local_fire_department", iconBg: "bg-red-500/10", iconColor: "text-red-500" }
  ];

  const exams = [
    {
      category: "Mathematics",
      duration: 60,
      questions: 50,
      title: "Linear Algebra & Vector Calculus",
      description: "Official mock examination covering vector spaces, matrix factorization, eigenvalues, and Stokes' theorem."
    },
    {
      category: "Computer Science",
      duration: 45,
      questions: 40,
      title: "React State & Lifecycle Management",
      description: "Intermediate level quiz evaluating React hooks, custom hook design, compiler behavior, and asynchronous state updates."
    },
    {
      category: "Economics",
      duration: 30,
      questions: 30,
      title: "Macroeconomics: Monetary Policy",
      description: "Comprehensive exam testing Central Banking operations, inflation metrics, liquidity tools, and aggregate supply shifts."
    },
    {
      category: "Mathematics",
      duration: 90,
      questions: 60,
      title: "Probability & Stochastic Processes",
      description: "Advanced assessment on Bayes' theorem, Markov chains, random walks, queuing systems, and regression confidence intervals."
    },
    {
      category: "Design",
      duration: 40,
      questions: 35,
      title: "UI/UX Design Systems in Figma",
      description: "Foundational exam covering Figma components, auto-layout variables, atomic design structures, and responsive layouts."
    },
    {
      category: "Physics",
      duration: 50,
      questions: 45,
      title: "Stellar Astrophysics & Mechanics",
      description: "Classical and modern physics examination covering orbital dynamics, energy curves, atomic spectroscopy, and red shift."
    }
  ];

  target.innerHTML = /*html*/ `
    <div class="flex-grow flex flex-col relative pb-margin bg-background">
      ${CbtHeader(user)}
      
      <main class="mt-16 p-lg md:p-xl flex-1 max-w-7xl w-full mx-auto space-y-xl">
        <!-- Title and Stats Header -->
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-lg">
          <div>
            <h2 class="font-h1 text-h1 text-primary">Academic Examination Center</h2>
            <p class="text-on-surface-variant font-body-lg text-body-lg mt-2">
              Select an official curriculum mock examination. All tests run in formal timed environments.
            </p>
          </div>
        </div>

        <!-- Quick Stats Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          ${stats.map(stat => CbtStatCard(stat)).join('')}
        </div>

        <!-- Available Exams Section -->
        <div class="space-y-lg pt-md">
          <div class="flex items-center justify-between border-b border-outline-variant/35 pb-4">
            <h3 class="font-h2 text-h2 text-primary">Available CBT Mock Exams</h3>
            <div class="flex items-center gap-2">
              <button class="px-4 py-2 border border-outline-variant rounded-xl text-sm font-semibold hover:bg-surface-container transition-colors flex items-center gap-1">
                <span class="material-symbols-outlined text-[18px]">filter_list</span>
                Filter
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            ${exams.map(exam => CbtExamCard(exam)).join('')}
          </div>
        </div>
      </main>
    </div>
  `;

  // Start exam listener placeholder
  target.querySelectorAll("button").forEach(btn => {
    if (btn.innerText.includes("Start Exam")) {
      btn.addEventListener("click", () => {
        alert("Exam mode placeholder: Timed assessment launcher would open here in full-screen.");
      });
    }
  });

  const backButton = target.querySelector("#back");

  backButton.addEventListener("click", (e) => {
    e.preventDefault();

    window.history.back();
  });
};
