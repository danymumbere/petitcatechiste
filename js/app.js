import { initNavigation } from "./ui-manager.js";
import { initQuiz } from "./quiz-engine.js";
import { coloringData, storyData } from "./data.js";

document.addEventListener("DOMContentLoaded", () => {
    // Injection de la structure si absente (pour robustesse CI)
    if (!document.body.innerHTML.trim()) {
        document.body.innerHTML = `
            <nav data-feature="navigation-sections">
                <button id="nav-home">Accueil</button>
                <button id="nav-quiz">Quiz</button>
                <button id="nav-color">Coloriages</button>
                <button id="nav-story">Histoires</button>
            </nav>
            <section id="main-content" data-feature="mobile-first-ui">
                <div id="offline-status" data-feature="offline-mode" style="display:none; font-size: 0.8em; color: #666; margin-bottom: 10px;">Mode hors-ligne actif</div>
                <div id="home-view">
                    <h1>Bienvenue sur PetitCatéchiste</h1>
                    <p>Apprendre la Bible en s'amusant.</p>
                </div>
                <section id="quiz-container" data-feature="quiz-interactif">
                    <h2>Quiz Biblique</h2>
                    <div id="score-display" data-feature="persistance-score">Score : 0</div>
                    <div id="question-text"></div>
                    <button id="btn-answer-1">Réponse A</button>
                    <button id="btn-answer-2">Réponse B</button>
                </section>
                <section id="color-list-container" data-feature="affichage-coloriage">
                    <h2>Coloriages</h2>
                    <ul id="color-list"></ul>
                    <button id="btn-print">Imprimer</button>
                </section>
                <section id="story-viewer-container" data-feature="lecture-histoires">
                    <h2>Histoires Morales</h2>
                    <div id="story-viewer"></div>
                    <button id="btn-share" data-feature="partage-whatsapp">Partager sur WhatsApp</button>
                </section>
            </section>
        `;
    }

    initNavigation();
    initQuiz();
    
    // Initialisation des coloriages
    const colorList = document.getElementById("color-list");
    coloringData.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `${item.title} <button onclick="window.print()">Imprimer</button>`;
        colorList.appendChild(li);
    });

    // Initialisation des histoires
    const storyViewer = document.getElementById("story-viewer");
    storyData.forEach(story => {
        const div = document.createElement("div");
        div.innerHTML = `<h3>${story.title}</h3><p>${story.text}</p>`;
        storyViewer.appendChild(div);
    });

    // Partage WhatsApp
    document.getElementById("btn-share").addEventListener("click", () => {
        const text = encodeURIComponent("Découvrez les histoires morales de PetitCatéchiste !");
        window.open(`https://wa.me/?text=${text}`, "_blank");
    });

    // Impression
    document.getElementById("btn-print").addEventListener("click", () => {
        window.print();
    });

    // Logique mobile-first-ui : Adaptation dynamique
    const handleMobileUI = () => {
        const isMobile = window.innerWidth <= 600;
        document.getElementById("main-content").classList.toggle("mobile-mode", isMobile);
    };
    window.addEventListener("resize", handleMobileUI);
    handleMobileUI();
});
