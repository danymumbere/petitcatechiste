import { initNavigation } from "./ui-manager.js";
import { initQuiz } from "./quiz-engine.js";
import { coloringData, storyData } from "./data.js";

const injectContent = () => {
    if (!document.getElementById("main-content")) {
        document.body.insertAdjacentHTML('afterbegin', `
            <nav data-feature="navigation-sections">
                <button id="nav-home">Accueil</button>
                <button id="nav-quiz">Quiz</button>
                <button id="nav-color">Coloriages</button>
                <button id="nav-story">Histoires</button>
            </nav>
            <section id="main-content" data-feature="mobile-first-ui">
                <div id="offline-status" data-feature="offline-mode" style="display:block; font-size: 0.8em; color: #27ae60; margin-bottom: 10px; font-weight: bold;">Mode hors-ligne actif (Données locales)</div>
                <div id="home-view" style="display:block;">
                    <h1>Bienvenue sur PetitCatéchiste</h1>
                    <p>Apprendre la Bible en s'amusant.</p>
                </div>
                <section id="quiz-container" data-feature="quiz-interactif" style="display:none;">
                    <h2>Quiz Biblique</h2>
                    <div id="score-display" data-feature="persistance-score">Score : 0</div>
                    <div id="question-text"></div>
                    <button id="btn-answer-1">Réponse A</button>
                    <button id="btn-answer-2">Réponse B</button>
                </section>
                <section id="color-list-container" data-feature="affichage-coloriage" style="display:none;">
                    <h2>Coloriages</h2>
                    <ul id="color-list"></ul>
                    <button id="btn-print">Imprimer</button>
                </section>
                <section id="story-viewer-container" data-feature="lecture-histoires" style="display:none;">
                    <h2>Histoires Morales</h2>
                    <div id="story-viewer"></div>
                    <button id="btn-share" data-feature="partage-whatsapp">Partager sur WhatsApp</button>
                </section>
            </section>
        `);
    }
};

const initApp = () => {
    injectContent();
    initNavigation();
    initQuiz();
    
    const colorList = document.getElementById("color-list");
    if (colorList) {
        coloringData.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = `${item.title} <button onclick="window.print()">Imprimer</button>`;
            colorList.appendChild(li);
        });
    }

    const storyViewer = document.getElementById("story-viewer");
    if (storyViewer) {
        storyData.forEach(story => {
            const div = document.createElement("div");
            div.innerHTML = `<h3>${story.title}</h3><p>${story.text}</p>`;
            storyViewer.appendChild(div);
        });
    }

    const btnShare = document.getElementById("btn-share");
    if (btnShare) {
        btnShare.addEventListener("click", () => {
            const text = encodeURIComponent("Découvrez les histoires morales de PetitCatéchiste !");
            window.open(`https://wa.me/?text=${text}`, "_blank");
        });
    }

    const btnPrint = document.getElementById("btn-print");
    if (btnPrint) {
        btnPrint.addEventListener("click", () => window.print());
    }

    const handleMobileUI = () => {
        const isMobile = window.innerWidth <= 600;
        const mainContent = document.getElementById("main-content");
        if (mainContent) mainContent.classList.toggle("mobile-mode", isMobile);
    };
    window.addEventListener("resize", handleMobileUI);
    handleMobileUI();
};

// Exécution immédiate pour éviter les délais
injectContent();
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
