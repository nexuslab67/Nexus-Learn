import { renderBattleHub } from "../pages/BattleHub.js";
import { renderDashboard } from "../pages/Dashboard.js";
import { renderDiscoverPage } from "../pages/Discover.js";
import { renderLibraryPage } from "../pages/Library.js";
import { renderAnalytics } from "../pages/PerformanceAnalytics.js";
import { renderQuizHub } from "../pages/QuizHub.js";
import { renderCbtPage } from "../pages/CbtPage.js";
import { renderLobbyPage } from "../pages/matchMaking/LobbyPage.js";
import { renderBattleSubjectSelect } from "../pages/BattleSubjectSelect.js";
import { renderQueuePage } from "../pages/matchMaking/QueuePage.js";
import { renderFlashClash } from "../pages/modes/FlashClash.js";
import { renderPresetSelect } from "../pages/BattlePresetSelect.js";
import { renderCoopLobby } from "../pages/matchMaking/CoopLobbyPage.js";
import { renderBattleRoyale } from "../pages/modes/BattleRoyale.js";
import { renderCoopPage } from "../pages/modes/coop.js";
import { renderBuzzerPage } from "../pages/modes/Buzzer.js";
import { renderPassTheQuestionPage } from "../pages/modes/PassTheQuestion.js";
import { renderSprintPage } from "../pages/modes/SprintPage.js";

// 🔐 NEW AUTHENTICATION PAGE IMPORT CONTROLLERS
import { renderLoginPage } from "../pages/auth/LoginPage.js";
import { renderSignupPage } from "../pages/auth/SignupPage.js";
import { matchSummaryController } from "../pages/modes/summary/matchSummaryController.js";

export const routes = {
    "/": renderDashboard,
    "/explore": renderDiscoverPage,
    "/library": renderLibraryPage,
    "/analytics": renderAnalytics,
    "/assessment": renderQuizHub,
    "/cbt": renderCbtPage,
    "/battle": renderBattleSubjectSelect,
    "/battle/subject-select": renderBattleSubjectSelect,
    "/battle/:subjectId": (target, subjectId) => renderBattleHub(target),

    // 🔐 NEW INDEPENDENT AUTHENTICATION STATIC PATH ENTRIES
    "/login": renderLoginPage,
    "/signup": renderSignupPage,

    // Intermediate Presets Selection Route (3-level match)
    "/battle/:subjectId/flash_clash": (target, subjectId) =>
        renderPresetSelect(target, subjectId, "flash_clash"),
    "/battle/:subjectId/buzzer": (target, subjectId) =>
        renderPresetSelect(target, subjectId, "buzzer"),
    "/battle/:subjectId/sprint": (target, subjectId) =>
        renderPresetSelect(target, subjectId, "sprint"),
    "/battle/:subjectId/battle_royale": (target, subjectId) =>
        renderPresetSelect(target, subjectId, "battle_royale"),
    "/battle/:subjectId/pass_the_question": (target, subjectId) =>
        renderPresetSelect(target, subjectId, "pass_the_question"),
    "/battle/:subjectId/coop": (target, subjectId) =>
        renderPresetSelect(target, subjectId, "coop"),

    // Queue Matchmaking Stage Routes (4-level match)
    "/battle/:subjectId/flash_clash/queue": (target, subjectId) =>
        renderQueuePage("flash_clash", target, subjectId),
    "/battle/:subjectId/buzzer/queue": (target, subjectId) =>
        renderQueuePage("buzzer", target, subjectId),
    "/battle/:subjectId/sprint_1v1/queue": (target, subjectId) =>
        renderQueuePage("sprint_1v1", target, subjectId),

    // Lobby Matchmaking Stage Routes (4-level match)
    "/battle/:subjectId/sprint_grand_prix/lobby": (target, subjectId) =>
        renderLobbyPage("sprint_grand_prix", target, subjectId),
    "/battle/:subjectId/battle_royale/lobby": (target, subjectId) =>
        renderLobbyPage("battle_royale", target, subjectId),
    "/battle/:subjectId/pass_the_question/lobby": (target, subjectId) =>
        renderLobbyPage("pass_the_question", target, subjectId),

    // CO-OP MatchMaking Stage Routes (4-level match)
    "/battle/:subjectId/coop_2v2/lobby": (target, subjectId) =>
        renderCoopLobby("coop_2v2", target, subjectId),
    "/battle/:subjectId/coop_3v3/lobby": (target, subjectId) =>
        renderCoopLobby("coop_3v3", target, subjectId),
    "/battle/:subjectId/coop_4v4/lobby": (target, subjectId) =>
        renderCoopLobby("coop_4v4", target, subjectId),
    "/battle/:subjectId/coop_5v5/lobby": (target, subjectId) =>
        renderCoopLobby("coop_5v5", target, subjectId),

    // Active Game Routes
    "/battle/:subjectId/flash_clash/game": (target, subjectId) =>
        renderFlashClash(target, subjectId),
    "/battle/:subjectId/battle_royale/game": (target, subjectId) =>
        renderBattleRoyale(target, subjectId),
    "/battle/:subjectId/coop_2v2/game": (target, subjectId) =>
        renderCoopPage(target, subjectId),
    "/battle/:subjectId/buzzer/game": (target, subjectId) =>
        renderBuzzerPage(target, subjectId),
    "/battle/:subjectId/pass_the_question/game": (target, subjectId) =>
        renderPassTheQuestionPage(target, subjectId),
    "/battle/:subjectId/sprint_1v1/game": (target, subjectId, mode = "sprint_1v1") =>
        renderSprintPage(target, subjectId, mode),
    "/battle/:subjectId/sprint_grand_prix/game": (target, subjectId, mode = "sprint_grand_prix") =>
        renderSprintPage(target, subjectId, mode),

    // End Game Screen
  "/battle/:subjectId/flash_clash/summary": (target, subjectId) => matchSummaryController(target, subjectId),
};