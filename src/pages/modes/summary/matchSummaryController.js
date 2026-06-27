import { renderMatchSummaryPage } from "./MatchSummaryPage";

export const matchSummaryController = (target, subjectId) => {
  // 📥 Read the saved dynamic backend packet bundle
  const payloadData = JSON.parse(sessionStorage.getItem("latest_arena_match_result"));
  console.log(payloadData);
  

  // Safe fallback shell to secure stability against unauthorized direct page refreshes
  const baselinePayload = payloadData || {
    modeId: "FLASH_CLASH",
    outcome: "DRAW",
    userEloChange: "0",
    finalScore: 0,
    players: [{ isYou: true, name: "You", score: 0 }, { isYou: false, name: "Challenger", score: 0 }],
    meta: { maxMultiplier: "1x" }
  };

  // Run your exact telemetry UI template function
  renderMatchSummaryPage(target, baselinePayload);

  // Re-bind the exit action back arrow parameters to drop the session variables cleanly
  const leaveBtn = target.querySelector("#summary-exit-lobby-btn");
  if (leaveBtn) {
    leaveBtn.addEventListener("click", (e) => {
      e.preventDefault();
      sessionStorage.removeItem("latest_arena_match_result");
      window.router.navigate(`/battle/${subjectId}`);
    });
  }
};