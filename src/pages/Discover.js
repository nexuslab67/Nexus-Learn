/**
 * Sub-components for the Discover Page
 */
export const DiscoverHeader = (userProfile) => /*html*/ `
  <header
    class="fixed top-0 right-0 left-0 md:left-20 h-16 glass-header bg-surface/80 z-40 flex items-center justify-between px-xl border-b border-outline-variant/30"
  >
    <h1 class="font-h2 text-h2 text-primary">Discover Courses</h1>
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

export const DiscoverHero = `<section class="pt-margin pb-margin px-xl mx-auto mt-16">
    <div class="max-w-5xl mx-auto text-center mb-margin">
      <h2 class="font-h1 text-h1 text-on-background mb-md">
        Master any skill with top tutors.
      </h2>
      <p class="text-on-surface-variant text-body-lg max-w-2xl mx-auto">
        Access certified academic courses mapped directly to your curriculum bounds.
      </p>
    </div>
    <div class="max-w-3xl mx-auto">
      <div class="relative group">
        <span class="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">search</span>
        <input
          class="w-full pl-16 pr-6 py-5 bg-surface-primary border border-outline-variant/30 rounded-2xl shadow-[0px_4px_20px_rgba(0,33,71,0.04)] text-body-lg focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-all placeholder:text-on-surface-variant"
          placeholder="Search for dynamic subjects, modules, or course keys..."
          type="text"
        />
        <button class="absolute right-3 top-1/2 -translate-y-1/2 bg-secondary text-on-secondary px-6 py-2.5 rounded-xl font-semibold shadow-md active:scale-95 transition-all">
          Search
        </button>
      </div>
    </div>
  </section>`;

export const FilterBar = () => /*html*/ `
  <section class="px-xl py-lg sticky top-16 glass-header bg-surface/80 z-40 border-b border-outline-variant/20">
    <div class="flex items-center justify-between gap-md overflow-x-auto custom-scrollbar pb-sm">
      <div class="flex items-center gap-2 shrink-0">
        <button class="px-lg py-sm bg-primary text-on-primary rounded-xl font-medium transition-all shadow-sm">All Content</button>
        <button class="px-lg py-sm bg-surface-primary text-on-surface-variant hover:text-primary rounded-xl font-medium transition-all border border-outline-variant/30">Computer Science</button>
        <button class="px-lg py-sm bg-surface-primary text-on-surface-variant hover:text-primary rounded-xl font-medium transition-all border border-outline-variant/30">Economics</button>
        <button class="px-5 py-2 bg-surface-primary text-on-surface-variant hover:text-primary rounded-xl font-medium transition-all border border-outline-variant/30">Mathematics</button>
      </div>
    </div>
  </section>
`;

export const CourseCard = (course) => {
  // Parse decimal types safely into standard localized system pricing strings
  const displayPrice = course.isFree ? "Free" : typeof course.price === "number" ? `$${course.price.toFixed(2)}` : `$${course.price}`;

  return /*html*/ `
    <div class="group bg-surface-primary rounded-2xl overflow-hidden shadow-[0px_4px_20px_rgba(0,33,71,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col border border-outline-variant/20">
      <div class="relative aspect-[16/10] overflow-hidden bg-primary-container/20 flex items-center justify-center">
        <span class="material-symbols-outlined text-4xl text-white/20">menu_book</span>
        <div class="absolute top-4 left-4">
          <span class="px-3 py-1 bg-surface-container-highest text-primary text-[10px] font-mono font-bold rounded border border-outline-variant uppercase tracking-wider">${course.code}</span>
        </div>
      </div>
      <div class="p-6 flex-1 flex flex-col">
        <h3 class="font-h3 text-h3 mb-sm group-hover:text-secondary transition-colors leading-tight min-h-[44px]">${course.title}</h3>
        <p class="text-on-surface-variant text-body-md mb-md line-clamp-2 flex-grow">
          ${course.description}
        </p>
        <div class="mt-auto pt-md border-t border-outline-variant/30 flex items-center justify-between">
          <span class="text-h3 font-bold ${course.isFree ? "text-secondary" : "text-primary"}">${displayPrice}</span>
          <button onclick="window.router.navigate('/battle')" class="text-secondary font-bold hover:underline flex items-center gap-1 cursor-pointer">
            Enter Arena
            <span class="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  `;
};

/**
 * Page Controller
 */
export const renderDiscoverPage = (target) => {
  const localProfile = JSON.parse(localStorage.getItem("nexus_user_profile") || "{}");

  // Aligned directly with your Prisma model attributes
  const courses = [
    {
      code: "CS-402",
      title: "Advanced React & Web State Management",
      description: "Deep dive into frontend architecture optimization rules, memory lifecycle management, and context pipelines.",
      isFree: false,
      price: 49.99
    },
    {
      code: "ECON-101",
      title: "Introduction to Behavioral Economics",
      description: "Analyze individual baseline decision frameworks and micro-market variations against conventional models.",
      isFree: true,
      price: 0.00
    },
    {
      code: "CS-510",
      title: "Mastering Neural Networks & Deep Learning",
      description: "Practical assessment strategies built around matrix processing calculations and vector calculus limits.",
      isFree: false,
      price: 89.00
    },
    {
      code: "DSN-204",
      title: "Visual Storytelling & Narrative Interface Design",
      description: "Core UX heuristics and user interface pacing patterns built using modern color geometry architectures.",
      isFree: false,
      price: 35.00
    }
  ];

  target.innerHTML = /*html*/ `
    ${DiscoverHeader(localProfile)}
    ${DiscoverHero}
    ${FilterBar()}
    
    <section class="px-xl py-margin">
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-gutter">
        ${courses.map((course) => CourseCard(course)).join("")}
      </div>
    </section>
  `;
};