import { authAPI } from "../../api/auth.js";

export const renderSignupPage = async (target) => {
  target.innerHTML = /*html*/ `
    <div class="bg-[#000a1e] min-h-screen text-white flex flex-col items-center justify-center p-md select-none font-sans antialiased">
      <div class="w-full max-w-2xl bg-[#0d1216] border border-[#1e2224] rounded-xl p-lg shadow-2xl relative overflow-hidden">
        
        <div class="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#00e3fd] to-transparent"></div>
        
        <header class="text-center mb-xl">
          <h1 class="text-h2 font-black tracking-tighter text-white uppercase">Create Account</h1>
          <p class="text-[11px] font-bold text-on-primary-container/60 uppercase tracking-widest mt-1">Register Cadet Profile Node</p>
        </header>

        <div id="auth-error-banner" class="hidden mb-md p-sm rounded bg-error/10 border border-error text-error text-xs font-bold text-center"></div>

        <form id="signup-form" class="space-y-sm">
          <div class="flex flex-col gap-xs">
            <label class="text-[10px] uppercase font-black tracking-wider text-white/40">Full Name</label>
            <input type="text" id="signup-name" required placeholder="eg. John Doe" 
              class="w-full bg-[#070b0d] border border-[#1e2224] rounded px-md py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00e3fd] transition-colors" />
          </div>

          <div class="flex flex-col gap-xs">
            <label class="text-[10px] uppercase font-black tracking-wider text-white/40">Email Address</label>
            <input type="email" id="signup-email" placeholder="johndoe@gmail.com" 
              class="w-full bg-[#070b0d] border border-[#1e2224] rounded px-md py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00e3fd] transition-colors" />
          </div>

          <div class="flex flex-col gap-xs">
            <label class="text-[10px] uppercase font-black tracking-wider text-white/40">Phone Number</label>
            <input type="tel" id="signup-phone" placeholder="+234..." 
              class="w-full bg-[#070b0d] border border-[#1e2224] rounded px-md py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00e3fd] transition-colors" />
          </div>

          <div class="flex flex-col gap-xs">
            <label class="text-[10px] uppercase font-black tracking-wider text-white/40">Password</label>
            <input type="password" id="signup-password" required placeholder="••••••••" 
              class="w-full bg-[#070b0d] border border-[#1e2224] rounded px-md py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00e3fd] transition-colors" />
          </div>

          <button type="submit" id="signup-submit-btn" class="w-full bg-[#00e3fd] text-[#000a1e] font-black py-sm rounded text-xs uppercase tracking-widest hover:shadow-[0_0_15px_rgba(0,227,253,0.4)] active:scale-[0.98] transition-all cursor-pointer mt-lg flex justify-center items-center gap-sm">
            <span class="material-symbols-outlined text-sm">person_add</span>
            Register Cadet
          </button>
        </form>

        <div class="relative my-xl text-center">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-[#1e2224]"></div></div>
          <span class="relative bg-[#0d1216] px-sm text-[9px] font-black text-white/30 uppercase tracking-widest">Or Authenticate Via</span>
        </div>

        <div class="grid grid-cols-4 gap-sm">
          ${["google", "apple", "microsoft", "facebook"].map(provider => /*html*/ `
            <button type="button" class="flex items-center justify-center py-sm bg-[#070b0d] border border-[#1e2224] rounded text-white/60 text-xs uppercase font-bold tracking-tighter">
              ${provider.slice(0, 3)}
            </button>
          `).join("")}
        </div>

        <footer class="mt-xl text-center">
          <p class="text-xs text-white/40">Already on grid? 
            <a href="/login" onclick="event.preventDefault(); window.router.navigate('/login')" class="text-[#00e3fd] font-bold hover:underline ml-1">Welcome Back</a>
          </p>
        </footer>

      </div>
    </div>
  `;

  const form = target.querySelector("#signup-form");
  const errorBanner = target.querySelector("#auth-error-banner");
  const submitBtn = target.querySelector("#signup-submit-btn");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBanner.classList.add("hidden");

    const name = target.querySelector("#signup-name").value.trim();
    const email = target.querySelector("#signup-email").value.trim();
    const phone = target.querySelector("#signup-phone").value.trim();
    const password = target.querySelector("#signup-password").value;

    if (!email && !phone) {
      errorBanner.innerText = "You must provide either an Email address or a Phone number.";
      errorBanner.classList.remove("hidden");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = "REGISTERING...";

    try {
      const result = await authAPI.signup({ name, email, phone, password });

      if (result.status === "success") {
        localStorage.setItem("nexus_auth_token", result.token);
        localStorage.setItem("nexus_user_profile", JSON.stringify(result.data.user));
        window.router.navigate("/");
      } else {
        errorBanner.innerText = result.message || "Registration parameter rejected.";
        errorBanner.classList.remove("hidden");
      }
    } catch (err) {
      errorBanner.innerText = "Ecosystem registration timeout.";
      errorBanner.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span class="material-symbols-outlined text-sm">person_add</span> Register Cadet`;
    }
  });
};