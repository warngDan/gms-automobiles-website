
document.addEventListener("DOMContentLoaded", async () => {
    const footerContainer = document.getElementById("site-footer");

    if (!footerContainer) return;

    try {
        const response = await fetch("/partials/footer.html");

        if (!response.ok) {
            throw new Error("Impossible de charger le footer.");
        }

        footerContainer.innerHTML = await response.text();

        const yearElement = footerContainer.querySelector("#footer-year");

        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }

    } catch (error) {
        console.error("Erreur lors du chargement du footer :", error);
    }
});
