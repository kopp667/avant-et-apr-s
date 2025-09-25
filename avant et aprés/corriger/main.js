import { createPricingCard } from "./pricing-card.js";

const app = document.getElementById("app");

const card = createPricingCard({
    title: "Forfait de base",
    price: "9,99 $/mois",
    features: [
        "1 Go de stockage",
        "Assistance de base",
        "Toutes les fonctionnalités principales"
    ],
    buttonLabel: "Démarrer l'essai",
    onClick: () => alert("Essai démarré !")
});

app.appendChild(card);

