import { authAPI } from "../../api/auth.js";

export const renderLoginPage = async (target) => {
  target.innerHTML = /*html*/ `
    <div class="bg-[#000a1e] min-h-screen text-white flex flex-col items-center justify-center p-md select-none font-sans antialiased">
      <div class="w-full max-w-2xl bg-[#0d1216] border border-[#1e2224] rounded-xl p-lg shadow-2xl relative overflow-hidden">
        
        <div class="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#00e3fd] to-transparent"></div>
        
        <header class="text-center mb-xl">
          <h1 class="text-h2 font-black tracking-tighter text-white uppercase">Welcome Back</h1>
          <p class="text-[11px] font-bold text-on-primary-container/60 uppercase tracking-widest mt-1">Authenticate Cadet Credentials</p>
        </header>

        <div id="auth-error-banner" class="hidden mb-md p-sm rounded bg-error/10 border border-error text-error text-xs font-bold text-center"></div>

        <form id="login-form" class="space-y-md">
          <div class="flex flex-col gap-xs">
            <label class="text-[10px] uppercase font-black tracking-wider text-white/40">Email or Phone Number</label>
            <input type="text" id="login-identifier" required placeholder="cadet@nexus.edu" 
              class="w-full bg-[#070b0d] border border-[#1e2224] rounded px-md py-sm text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00e3fd] transition-colors" />
          </div>

          <div class="flex flex-col gap-xs">
            <label class="text-[10px] uppercase font-black tracking-wider text-white/40">Password</label>
            <input type="password" id="login-password" required placeholder="••••••••" 
              class="w-full bg-[#070b0d] border border-[#1e2224] rounded px-md py-sm text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00e3fd] transition-colors" />
          </div>

          <button type="submit" id="login-submit-btn" class="w-full bg-[#00e3fd] text-[#000a1e] font-black py-sm rounded text-xs uppercase tracking-widest hover:shadow-[0_0_15px_rgba(0,227,253,0.4)] active:scale-[0.98] transition-all cursor-pointer mt-md flex justify-center items-center gap-sm">
            <span class="material-symbols-outlined text-sm">vpn_key</span>
            Authenticate
          </button>
        </form>

        <div class="relative my-xl text-center">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-[#1e2224]"></div></div>
          <span class="relative bg-[#0d1216] px-sm text-[9px] font-black text-white/30 uppercase tracking-widest">Or Authenticate Via</span>
        </div>

        <div class="grid grid-cols-4 gap-sm">
          ${["google", "apple", "microsoft", "facebook"].map(provider => /*html*/ `
            <button type="button" onclick="console.log('Initiating federated auth for: ${provider}')" 
              class="flex items-center justify-center py-sm bg-[#070b0d] border border-[#1e2224] rounded text-white/60 hover:text-[#00e3fd] hover:border-[#00e3fd] transition-colors cursor-pointer text-xs uppercase font-bold tracking-tighter">
              ${provider.slice(0, 3)}
            </button>
          `).join("")}
        </div>

        <footer class="mt-xl text-center">
          <p class="text-xs text-white/40">New to the grid? 
            <a href="/signup" onclick="event.preventDefault(); window.router.navigate('/signup')" class="text-[#00e3fd] font-bold hover:underline ml-1">Create Account</a>
          </p>
        </footer>

      </div>
    </div>
  `;

  // Dynamic execution listener layer
  const form = target.querySelector("#login-form");
  const errorBanner = target.querySelector("#auth-error-banner");
  const submitBtn = target.querySelector("#login-submit-btn");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBanner.classList.add("hidden");
    submitBtn.disabled = true;
    submitBtn.innerText = "AUTHENTICATING...";

    try {
      const payload = {
        identifier: target.querySelector("#login-identifier").value.trim(),
        password: target.querySelector("#login-password").value
      };

      const result = await authAPI.login(payload);

      if (result.status === "success") {
        localStorage.setItem("nexus_auth_token", result.token);
        localStorage.setItem("nexus_user_profile", JSON.stringify(result.data.user));
        window.location.href = "/"; // Boot into internal authenticated route space
      } else {
        errorBanner.innerText = result.message || "Authentication credentials rejected.";
        errorBanner.classList.remove("hidden");
      }
    } catch (err) {
      errorBanner.innerText = "Ecosystem network timeout. Check terminal state.";
      errorBanner.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span class="material-symbols-outlined text-sm">vpn_key</span> Authenticate`;
    }
  });
};