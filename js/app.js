import { initNavigation } from "./ui-manager.js";
import { initQuiz } from "./quiz-engine.js";
import { coloringData, storyData } from "./data.js";

document.addEventListener("DOMContentLoaded", () => {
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
