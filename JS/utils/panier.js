// Met à jour le petit chiffre rouge sur le panier
export function majPanier(liste) {
    document.getElementById('nb-articles').textContent = liste.nombreArticles();
}

// Appelée à chaque + ou - (ajouter - retirer)
export function actualiserPanier(liste) {
    majPanier(liste);
    afficherResume(liste);   // résumé des produits choisis
}

// Remplit la carte du panier (en haut à gauche) et l'affiche
export function afficherResume(liste) {
    const resume = document.getElementById('resume-panier');
    const articles = liste.articlesChoisis();

    // Une ligne de tableau par article choisi
    let lignes = '';
    for (const carte of articles) {
        lignes += `
            <tr>
                <td>${carte.nom}</td>
                <td>${carte.quantite}</td>
                <td>${carte.prix} CFA</td>
                <td>${carte.quantite * carte.prix} CFA</td>
            </tr>
        `;
    }

    // Panier vide : un petit message
    if (articles.length === 0) {
        lignes = '<tr><td colspan="4">Panier vide</td></tr>';
    }

    resume.innerHTML = `
        <button id="fermer-panier">×</button>
        <h3>Mon panier</h3>
        <table>
            <tr>
                <th>Article</th>
                <th>Qté</th>
                <th>Prix unit.</th>
                <th>Total</th>
            </tr>
            ${lignes}
        </table>
        <p class="resume_total">Grand total : ${liste.montantTotal()} CFA</p>
        <button id="commander">Commander</button>
    `;
    resume.hidden = false;   // on affiche la carte
}

// Cache la carte du panier
export function fermerResume() {
    document.getElementById('resume-panier').hidden = true;
}