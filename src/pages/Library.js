/**
 * Sub-components for the Library Page
 */

export const LibraryHero = (user) => /*html*/ `
  <div class="mb-xl">
    <h1 class="font-h1 text-h1 text-primary mb-xs">My Library</h1>
    <p class="font-body-lg text-body-lg text-on-surface-variant">
      Welcome back, ${user.name}! Your learning dashboard is locked and ready.
    </p>
  </div>
`;

export const ActivityCard = (activity) => /*html*/ `
  <div class="bg-primary-container text-white p-lg rounded-lg flex items-center justify-between shadow-md relative overflow-hidden group">
    <div class="flex-1 pr-md z-10">
      <span class="text-label-sm text-secondary-container font-medium mb-sm block uppercase tracking-wider">Current Training Track</span>
      <h3 class="font-h3 text-h3 mb-lg">${activity.title}</h3>
      <button onclick="window.router.navigate('/battle')" class="bg-secondary-container text-on-secondary-container px-lg py-md rounded-lg font-button active:scale-95 transition-transform cursor-pointer">
        Launch Arena Match
      </button>
    </div>
    <div class="relative w-32 h-32 flex items-center justify-center z-10 shrink-0">
      <svg class="w-full h-full transform -rotate-90">
        <circle class="text-white/10" cx="64" cy="64" fill="transparent" r="54" stroke="currentColor" stroke-width="12"></circle>
        <circle class="text-secondary-container" cx="64" cy="64" fill="transparent" r="54" stroke="currentColor" stroke-dasharray="339.292" stroke-dashoffset="${339.292 - (339.292 * activity.progress) / 100}" stroke-linecap="round" stroke-width="12"></circle>
      </svg>
      <span class="absolute text-h3 font-bold">${activity.progress}%</span>
    </div>
    <div class="absolute -right-8 -top-8 w-32 h-32 bg-secondary-container/10 rounded-full blur-2xl"></div>
  </div>
`;

export const EnrolledCourseCard = (course) => /*html*/ `
  <div class="bg-[#0d1216] text-white rounded-lg border border-outline-variant p-lg shadow-sm flex flex-col hover:border-secondary-container transition-colors">
    <div class="mb-md flex justify-between items-center">
      <span class="bg-surface-container text-primary px-sm py-xs rounded text-label-sm font-mono font-bold uppercase">${course.code}</span>
      <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-secondary">ACTIVE</span>
    </div>
    <h3 class="font-h3 text-h3 text-white mb-md min-h-[44px] leading-tight">${course.title}</h3>
    <div class="mt-auto pt-lg border-t border-white/5">
      <div class="flex justify-between items-center mb-sm text-label-sm">
        <span class="text-white/40">Syllabus Progress</span>
        <span class="font-mono font-bold text-secondary-fixed-dim">${course.progress}%</span>
      </div>
      <div class="w-full bg-white/10 rounded-full h-2 mb-lg">
        <div class="bg-secondary-container h-2 rounded-full" style="width: ${course.progress}%"></div>
      </div>
      <button onclick="window.router.navigate('/battle')" class="w-full py-sm border border-secondary text-secondary font-button rounded-lg hover:bg-white/5 transition-colors cursor-pointer text-xs uppercase tracking-widest font-black">
        Enter Arena Lobby
      </button>
    </div>
  </div>
`;

/**
 * Page Controller
 */
export const renderLibraryPage = (target) => {
  const localProfile = JSON.parse(localStorage.getItem("nexus_user_profile") || "{}");

  const user = { 
    name: localProfile.name || "Collins Cadet"
  };

  const activities = [
    { title: "Advanced React & Web State Management", progress: 75 },
    { title: "Microeconomics & Market Dynamics", progress: 40 },
  ];

  // Properties mapped cleanly against your structural backend Course model fields
  const enrolledCourses = [
    { code: "CS-402", title: "Advanced React & State Management", progress: 75 },
    { code: "ECON-101", title: "Macroeconomics & Fiscal Policy", progress: 40 },
    { code: "DSN-204", title: "UI/UX Design Systems in Figma", progress: 10 },
  ];

  target.innerHTML = /*html*/ `
    <div class="flex-grow max-w-7xl w-full mx-auto px-lg py-xl">
      ${LibraryHero(user)}

      <section class="mb-xl">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
          ${activities.map((act) => ActivityCard(act)).join("")}
        </div>
      </section>

      <section>
        <div class="flex items-center justify-between mb-lg">
          <h2 class="font-h2 text-h2 text-primary">Enrolled Course Tracks</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          ${enrolledCourses.map((course) => EnrolledCourseCard(course)).join("")}
        </div>
      </section>
    </div>
  `;
};