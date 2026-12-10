import { pictures } from "../data/pictures.js";
import { ListeProduit } from "./components/ListeProduit.js";
import { actualiserPanier, afficherResume, fermerResume } from "./utils/panier.js";

const photo = document.getElementById('photo');

// On crée la liste ( à chaque + ou -, on actualise
const liste_produits = new ListeProduit({
    pictures,
    onChange: () => actualiserPanier(liste_produits)
});

// On affiche la grille dans la page
liste_produits.mount(photo);

// Un seul écouteur de clic pour la croix et l'icône du panier
document.addEventListener('click', function (e) {
    // Clic sur la croix , le résumé
    if (e.target.closest('#fermer-panier')) {
        fermerResume();
        return;
    }
    // Clic sur l'icône du panier : on affiche la carte
    if (e.target.closest('#zone-panier')) {
        afficherResume(liste_produits);
    }
});