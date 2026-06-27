import { routes } from "./routes.js";

const appContainer = document.getElementById("app");

// 🛡️ AUTH FILTER: Explicit public boundaries
const PUBLIC_ROUTES = ["/login", "/signup"];

export const handleRouting = async () => {
    // Clean trailing slashes safely
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    let renderPage = null;
    let urlParams = [];

    // 🔒 GUARD CONDITION: Verify token credentials availability
    const isAuthenticated = !!localStorage.getItem("nexus_auth_token");

    // Route defense interceptor: If unauthenticated and targeting an app screen, force bounce
    if (!isAuthenticated && !PUBLIC_ROUTES.includes(path)) {
        console.warn("⛔ Route block triggered. Rerouting to authorization checkpoint.");
        window.history.replaceState(null, null, "/login");
        await routes["/login"](appContainer);
        return;
    }

    // Loopback block: If already authorized, shield them from accessing login/signup entry forms
    if (isAuthenticated && PUBLIC_ROUTES.includes(path)) {
        window.history.replaceState(null, null, "/");
        await routes["/"](appContainer);
        return;
    }

    // 1. Exact static matches first
    if (routes[path]) {
        renderPage = routes[path];
    } else {
        const dynamicStagePattern = /^\/battle\/([^/]+)\/([^/]+)\/([^/]+)$/;
        const dynamicModePattern = /^\/battle\/([^/]+)\/([^/]+)$/;
        const dynamicSubjectPattern = /^\/battle\/([^/]+)$/;

        const stageMatch = path.match(dynamicStagePattern);
        const modeMatch = path.match(dynamicModePattern);
        const subjectMatch = path.match(dynamicSubjectPattern);

        // 1.5. Check for 4-Level Deep Match (Subject + Mode + Stage Match)
        if (stageMatch) {
            const subjectId = stageMatch[1]; // e.g., "economics"
            const modeId = stageMatch[2];    // e.g., "battle_royale"
            const stage = stageMatch[3];     // e.g., "lobby"

            const routeKey = `/battle/:subjectId/${modeId}/${stage}`;
            if (routes[routeKey]) {
                renderPage = routes[routeKey];
                urlParams = [subjectId]; // Pass subject context to handler
            }
        }
        // 2. Check for 3-Level Deep Match (Subject + Mode Match)
        else if (modeMatch) {
            const subjectId = modeMatch[1]; // e.g., "economics"
            const modeId = modeMatch[2];    // e.g., "battle_royale"

            const routeKey = `/battle/:subjectId/${modeId}`;
            if (routes[routeKey]) {
                renderPage = routes[routeKey];
                urlParams = [subjectId]; // Pass subject context along to the handler
            }
        }
        // 3. Fallback: Check for 2-Level Deep Match (Subject Selection only)
        else if (subjectMatch) {
            renderPage = routes["/battle/:subjectId"];
            urlParams = [subjectMatch[1]]; // e.g., ["economics"]
        }
    }

    // Final Fallback if everything fails
    if (!renderPage) {
        renderPage = routes["/"];
    }

    // Clear container layout view shell
    appContainer.innerHTML = "";

    // Execute controller layer function
    await renderPage(appContainer, ...urlParams);
};

export const navigateTo = (url) => {
    window.history.pushState(null, null, url);
    handleRouting();
};

window.router = { navigate: navigateTo };