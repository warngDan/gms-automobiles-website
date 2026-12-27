document.addEventListener("DOMContentLoaded", async () => {
    const headerContainer = document.getElementById("site-header");

    if (!headerContainer) return;

    try {
        const response = await fetch("/partials/header.html");

        if (!response.ok) {
            throw new Error("Impossible de charger le header.");
        }

        headerContainer.innerHTML = await response.text();

    } catch (error) {
        console.error("Erreur lors du chargement du header :", error);
    }
});