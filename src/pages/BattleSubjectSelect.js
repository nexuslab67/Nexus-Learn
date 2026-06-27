/**
 * 📊 1. SUBJECT DATA DEFINTIONS
 * Easily add, remove, or modify subjects without messing with the markup layout.
 */
const academicSubjects = [
  {
    id: "mathematics",
    title: "Mathematics",
    description: "Master the art of logic, calculus, and abstract structures. Compete in rapid-fire theorem solving.",
    icon: "functions",
    metric: "Rank: #452",
    isLocked: false
  },
  {
    id: "computer_science",
    title: "Computer Science",
    description: "Navigate data structures, algorithms, and high-performance computing systems in the arena.",
    icon: "terminal",
    metric: "98th Percentile",
    isLocked: false,
    extraClasses: "md:col-span-2 lg:col-span-1" // Preserves your custom layout layout
  },
  {
    id: "physics",
    title: "Physics",
    description: "Explore the fundamental laws of the universe from quantum mechanics to cosmic relativity.",
    icon: "rocket_launch",
    metric: "Rank: #1,204",
    isLocked: false
  },
  {
    id: "chemistry",
    title: "Chemistry",
    description: "Synthesize knowledge through molecular dynamics and complex organic chemical reactions.",
    icon: "science",
    metric: "84th Percentile",
    isLocked: false
  },
  {
    id: "economics",
    title: "Economics",
    description: "Analyze market behaviors and macro-fiscal policies to dominate the economic arena.",
    icon: "trending_up",
    metric: "Rank: #89",
    isLocked: false
  },
  {
    id: "sociology",
    title: "Sociology",
    description: "Unlocks Level 10",
    icon: "lock",
    metric: "Locked",
    isLocked: true
  }
];

/**
 * 🧱 2. REUSABLE SUB-COMPONENTS
 */

// A. Dynamic Subject Card Component
export const SubjectCard = (subject) => {
  // Render locked state view
  if (subject.isLocked) {
    return /*html*/`
      <div class="bg-surface-container opacity-60 border border-dashed border-outline-variant p-lg rounded-lg flex flex-col justify-center items-center text-center gap-sm min-h-[220px]">
        <span class="material-symbols-outlined text-on-surface-variant text-[40px]">lock</span>
        <h3 class="font-h3 text-h3 text-on-surface-variant">${subject.title}</h3>
        <p class="font-label-sm text-on-surface-variant uppercase tracking-wider">${subject.description}</p>
      </div>
    `;
  }

  // Render clickable, active subject card
  return /*html*/`
    <div 
      data-id="${subject.id}"
      class="subject-card bg-surface-container-lowest border border-outline-variant p-lg rounded-lg subject-card-hover transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:border-secondary-container ${subject.extraClasses || ''}"
    >
      <div>
        <div class="w-12 h-12 bg-primary-container rounded-lg flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
          <span class="material-symbols-outlined text-secondary-fixed text-[28px]">${subject.icon}</span>
        </div>
        <h3 class="font-h3 text-h3 text-on-background mb-sm">${subject.title}</h3>
        <p class="font-body-md text-on-surface-variant">${subject.description}</p>
      </div>
      <div class="mt-xl flex items-center">
        <div class="bg-surface-container-high text-on-secondary-container font-label-sm px-md py-xs rounded-full">
          ${subject.metric}
        </div>
        <span class="ml-auto material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
      </div>
    </div>
  `;
};

/**
 * 🎮 3. MAIN PAGE CONTROLLER
 */
export const renderBattleSubjectSelect = (target) => {
  // Tracks the currently chosen subject ID strings in memory block context
  let selectedSubjectId = null;

  target.innerHTML = /*html*/`
    <header class="w-full top-0 sticky bg-surface border-b border-outline-variant shadow-sm z-50">
      <div class="flex justify-between items-center px-lg py-sm w-full max-w-[1280px] mx-auto">
        <div class="flex items-center gap-md">
          <div id="back-btn" class="flex items-center justify-center p-xs hover:bg-surface-container-low transition-colors rounded-lg cursor-pointer">
            <span class="material-symbols-outlined text-on-surface-variant">arrow_back</span>
          </div>
          <h2 class="font-h3 text-h3 font-bold text-primary">Nexus Learn</h2>
        </div>
      </div>
    </header>

    <main class="max-w-[1280px] mx-auto px-margin py-xl flex flex-col gap-xl">
      <section class="flex flex-col gap-sm">
        <h1 class="font-h1 text-h1 text-on-background">Select Academic Discipline</h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Choose a subject to launch your study arena and challenge your peers. Each discipline unlocks unique quests and competitive rankings.
        </p>
      </section>

      <div class="bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
        ${academicSubjects.map(subject => SubjectCard(subject)).join('')}
      </div>

      <section class="mt-xl border-t border-outline-variant pt-xl flex flex-col items-center">
        <button id="proceed-btn" class="bg-secondary-container text-on-secondary-container font-button text-button px-xl py-lg rounded-lg shadow-md hover:shadow-lg hover:brightness-105 active:scale-95 transition-all flex items-center gap-md opacity-50 cursor-not-allowed" disabled>
          Proceed to Battle Hub
          <span class="material-symbols-outlined">swords</span>
        </button>
        <p class="font-label-sm text-on-surface-variant mt-md">Select a subject above to open your battle arena parameters.</p>
      </section>
    </main>
  `;

  // 🧮 DOM Interactive Selections
  const subjectCards = document.querySelectorAll(".subject-card");
  const proceedBtn = document.getElementById("proceed-btn");
  const backBtn = document.getElementById("back-btn");


  // Click handler loop across matching elements
  subjectCards.forEach((card) => {
    card.addEventListener("click", () => {
      selectedSubjectId = card.getAttribute("data-id");

      // 1. Reset all visual card layers
      subjectCards.forEach((c) => {
        c.classList.remove("border-secondary", "border-[2px]", "ring-2", "ring-secondary-fixed");
        c.classList.add("border-outline-variant");
      });

      // 2. High-contrast select highlight modifiers
      card.classList.remove("border-outline-variant");
      card.classList.add("border-secondary", "border-[2px]", "ring-2", "ring-secondary-fixed");

      // 3. Scale micro-animations
      card.style.transform = "scale(0.98)";
      setTimeout(() => { card.style.transform = "translateY(-4px)"; }, 100);

      // 4. Activate Proceed Action State Handler
      proceedBtn.classList.remove("opacity-50", "cursor-not-allowed");
      proceedBtn.removeAttribute("disabled");
      console.log("Selected Subject ID:", selectedSubjectId);

    });
  });

  // 🚀 Dynamic routing: URL mutations on CTA execution
  proceedBtn.addEventListener("click", () => {
    if (!selectedSubjectId) return;

    // Smoothly pushes URL string state transformation e.g. /battle -> /battle/mathematics
    let currentUrlPath = window.location.pathname.replace(/\/$/, "");
    currentUrlPath = currentUrlPath.replace("/subject-select", "");
    router.navigate(`${currentUrlPath}/${selectedSubjectId}`);
  });

  // Native History API back navigation stack shift
  backBtn.addEventListener("click", (e) => {
    e.preventDefault();
    router.navigate("/assessment");
  });
};