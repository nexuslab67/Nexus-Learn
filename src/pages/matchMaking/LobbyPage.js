// Global reference pointer context to clear active countdown intervals
let activeLobbyIntervalId = null;
let activeLobbyTimeoutId = null;

/**
 * 🎮 MAIN PAGE CONTROLLER
 */
export const renderLobbyPage = (mode, target, subjectId = "general") => {
  console.log(subjectId);

  // Clear any dangling timers instantly before mounting a fresh view
  if (activeLobbyIntervalId) clearInterval(activeLobbyIntervalId);
  if (activeLobbyTimeoutId) clearTimeout(activeLobbyTimeoutId);

  // Capitalize strings cleanly for dynamic lobby contexts
  const formattedMode = mode.replace(/_/g, ' ').toUpperCase();
  const formattedSubject = subjectId.charAt(0).toUpperCase() + subjectId.slice(1);

  target.innerHTML = /*html*/`
    <div class="flex min-h-screen bg-primary relative pb-24 md:pb-0 overflow-y-auto">
        <main class="flex-1 flex flex-col items-center justify-center relative p-md md:p-lg bg-transparent z-10 max-w-5xl mx-auto w-full pt-16">
            
            <div class="absolute top-4 left-1/2 -translate-x-1/2 text-center w-full px-md">
              <span class="text-[10px] md:text-label-sm font-bold text-secondary-fixed-dim bg-secondary-fixed-dim/10 border border-secondary-fixed-dim/20 px-md py-1 rounded-full uppercase tracking-widest">
                ${formattedSubject} Arena • ${formattedMode}
              </span>
            </div>

            <div class="relative flex flex-col items-center justify-center mt-6 md:mt-0" id="matchmaking-ring">
                <div class="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full border-[4px] border-secondary/20 relative flex items-center justify-center">
                    <div class="absolute inset-0 rounded-full border-t-[4px] border-secondary-fixed-dim animate-ring neon-glow-blue"></div>
                    <div class="absolute inset-3 rounded-full border-b-[3px] border-inverse-primary animate-ring neon-glow-violet" style="animation-direction: reverse; animation-duration: 6s;"></div>
                    
                    <div class="flex flex-col items-center z-10 text-center px-sm">
                        <span class="text-secondary-fixed-dim text-[10px] md:text-label-sm uppercase tracking-widest mb-xs opacity-80 whitespace-nowrap">Finding players...</span>
                        <h2 class="text-3xl md:text-h1 font-bold text-white tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]" id="countdown-timer">00:14</h2>
                    </div>
                </div>
            </div>

            <div class="mt-lg md:mt-xl grid grid-cols-2 lg:grid-cols-4 gap-md md:gap-lg w-full px-sm" id="player-slots-container">
                <div class="glass-panel rounded-xl p-sm md:p-md flex flex-col items-center border-secondary-fixed/30 border-2 transition-transform hover:scale-105 duration-300">
                    <div class="relative w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-secondary-fixed-dim p-1 mb-sm md:mb-md">
                        <img class="w-full h-full object-cover rounded-full" alt="User Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQCUpgGO0XxapONG2lFlOPzdf4mRKGDzGrg-mesxerbvW7Mlg6kfee_8_Z7Rzgd6qzdLFo24_LIAkuqjt24NJHZ2wVkniloEw1tnnmZYoGWuWIpe5T7Im14fhhvH_B3q-ce6sRDHSV1NBS1gZ8lzGs2J4qxch9fmQ4ZUoACB46bSLQEplZyJnwRqkQ6Ansh3khJ8nPTvFogPKLTAHQQuNUQV2sZfoyAUM_hQZsvnI-j1s-qtlawQCVPlvPBhEEuNmyupXEhB4yJp8" />
                        <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-secondary text-white text-[8px] md:text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter whitespace-nowrap">CONNECTED</div>
                    </div>
                    <span class="text-secondary-fixed text-sm md:text-base font-bold truncate max-w-full">Arch-Mage (You)</span>
                    <span class="text-on-primary-container/60 text-[11px] md:text-label-sm">ELITE IV</span>
                </div>

                <div class="glass-panel rounded-xl p-sm md:p-md flex flex-col items-center border-secondary-fixed/30 border-2 transition-transform hover:scale-105 duration-300">
                    <div class="relative w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-secondary-fixed-dim p-1 mb-sm md:mb-md">
                        <img class="w-full h-full object-cover rounded-full" alt="User Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZdpVO7i9CSnmIG8WjY5hMkxY_KQcVrOYTXog06gsfZtmWEM3FSc3U8rjNxCcur4gORQhwf9-XbIKPyqatR_4_wc-7O4kxmEMBfQHEOF6Ac1k1AlC7TKEAT6HPKezTFeygHdxsRKWfj37YzYTZrmG6W9p6VpZnEh1xRn-0jRUbvh7stE4kkK0rug7cy0cAlbsJegytb1LUYkat2qEb8qlAac6Gg3yIlvy1iy3O5YRL6rjm5gh3nOlfTb41UNxiw2Gm84HxqtfU6-Q" />
                        <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-secondary text-white text-[8px] md:text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter whitespace-nowrap">CONNECTED</div>
                    </div>
                    <span class="text-secondary-fixed text-sm md:text-base font-bold truncate max-w-full">Cipher_Queen</span>
                    <span class="text-on-primary-container/60 text-[11px] md:text-label-sm">ELITE II</span>
                </div>

                <div class="glass-panel rounded-xl p-sm md:p-md flex flex-col items-center border-secondary-fixed/30 border-2 transition-transform hover:scale-105 duration-300">
                    <div class="relative w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-secondary-fixed-dim p-1 mb-sm md:mb-md">
                        <img class="w-full h-full object-cover rounded-full" alt="User Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDMr25Pt7XrIlh1CxFuLx2we9XuQZcBp94JcZMuMGuz2I2oscP1vwClOjHbuQabyjl50d29MMLqZRrNjUxIK8laBM5oZ_tB6gsnas_K937hzgsnr9c7XVdaSxgTAcU2zw2CoaMzewuli-UsRZBKJicg7VfiikfZQR2EAfjWHef052KN6NecITTQm6WyBt9AeD8Is4z4_4ZgkyjSnP0-vEKufiHG9VbY5dlHDdDgpLtfxb3JQ4MxuluwbyqScgybznJH8YwsbE-_Lg" />
                        <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-secondary text-white text-[8px] md:text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter whitespace-nowrap">CONNECTED</div>
                    </div>
                    <span class="text-secondary-fixed text-sm md:text-base font-bold truncate max-w-full">LogicGate_88</span>
                    <span class="text-on-primary-container/60 text-[11px] md:text-label-sm">ELITE III</span>
                </div>

                <div class="pulse-placeholder glass-panel rounded-xl p-sm md:p-md flex flex-col items-center border-dashed border-2 border-secondary-fixed/40 bg-white/5 animate-pulse">
                    <div class="w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-secondary-fixed/20 bg-primary/40 flex items-center justify-center mb-sm md:mb-md">
                        <span class="material-symbols-outlined text-2xl md:text-[32px] text-secondary-fixed/30">person_add</span>
                    </div>
                    <span class="text-secondary-fixed/40 text-xs md:text-sm font-bold tracking-widest uppercase">WAITING...</span>
                    <div class="h-3 w-12 bg-white/10 rounded mt-sm"></div>
                </div>
            </div>

            <div class="mt-lg md:mt-xl flex gap-md md:gap-lg w-full justify-center px-sm">
                <button id="ready-btn" class="flex-1 md:flex-none px-lg md:px-xl py-sm md:py-md bg-secondary text-on-secondary rounded-full font-button text-sm md:text-base shadow-lg shadow-secondary/20 active:scale-95 cursor-pointer transition-transform font-bold flex items-center justify-center gap-sm">
                    <span class="material-symbols-outlined text-base md:text-lg">bolt</span>
                    Ready Up
                </button>
                <button id="cancel-queue-btn" class="flex-1 md:flex-none px-lg md:px-xl py-sm md:py-md border-2 border-secondary-fixed/30 text-secondary-fixed rounded-full font-button text-sm md:text-base hover:bg-secondary-fixed/10 cursor-pointer active:scale-95 transition-all font-medium">
                    Cancel Queue
                </button>
            </div>
        </main>
    </div>
  `;

  // ⏱️ Corrected Micro-interaction: Countdown Timer Loop (Counting DOWN smoothly!)
  const countdownEl = target.querySelector('#countdown-timer');
  let seconds = 14;

  activeLobbyIntervalId = setInterval(() => {
    if (seconds > 0) {
      seconds--; // ✅ Fixed layout tracking reduction countdown
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      if (countdownEl) {
        countdownEl.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }
    } else {
      clearInterval(activeLobbyIntervalId);
    }
  }, 1000);

  // 🏎️ Micro-interaction: Simulated Player Admission Lifecycle Event Hook
  activeLobbyTimeoutId = setTimeout(() => {
    const player4 = target.querySelector('.pulse-placeholder');
    if (player4) {
      player4.classList.remove('border-dashed', 'pulse-placeholder', 'bg-white/5', 'animate-pulse');
      player4.classList.add('border-secondary-fixed/30');
      player4.innerHTML = `
        <div class="relative w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-secondary-fixed-dim p-1 mb-sm md:mb-md">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWQNtvrGGEucNL4s3julCCuVuzYuUkQyKk1Oa9ouJOWx2P0qM3QP-874yzXfchJkFS3nZVKTPYCeROg5b4zfckXt5uggWoratop_u0PU93zzT7CdPYlkcMvK6opmp3Ptg9nTptw1mW-3D6F-r-WSJ2sb9eHFOu7-PYlLMTn0YQGK-xSzeBVf82peyJcR4JRTjp90oOSrmf6dGnU_YKWIT1PoC9TzZ1_gjy0GjDbSQeYeiQPVFXk-ee8rbWfQchx2iWaECicdffYGQ" alt="Connected Avatar" class="w-full h-full object-cover rounded-full">
            <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-secondary text-white text-[8px] md:text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter whitespace-nowrap">CONNECTED</div>
        </div>
        <span class="text-secondary-fixed text-sm md:text-base font-bold truncate max-w-full">Neo_Gen_Z</span>
        <span class="text-on-primary-container/60 text-[11px] md:text-label-sm">ELITE I</span>
      `;
    }
  }, 5000); // Trigger a bit faster for better presentation value

  // ↩️ Central Escape Navigation Events
  const cancelBtn = target.querySelector("#cancel-queue-btn");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      // Clean hooks completely to lock thread safely
      if (activeLobbyIntervalId) clearInterval(activeLobbyIntervalId);
      if (activeLobbyTimeoutId) clearTimeout(activeLobbyTimeoutId);

      // Dynamic redirection to the targeted subject arena view container path
      router.navigate(`/battle/${subjectId}`);
    });
  }

  // Ready Button Alert Simulator Hook
  const readyBtn = target.querySelector("#ready-btn");
  if (readyBtn) {
    readyBtn.addEventListener("click", () => {
      alert(`[Lobby Sync] Player flagged as READY. Waiting for matching socket states...`);
    });
  }
};