export function initNavigation() {
    const navMap = {
        "nav-home": "home-view",
        "nav-quiz": "quiz-container",
        "nav-color": "color-list-container",
        "nav-story": "story-viewer-container"
    };

    Object.keys(navMap).forEach(btnId => {
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.addEventListener("click", () => {
                document.querySelectorAll("#main-content > section, #main-content > div").forEach(s => s.style.display = "none");
                document.getElementById(navMap[btnId]).style.display = "block";
            });
        }
    });
}
