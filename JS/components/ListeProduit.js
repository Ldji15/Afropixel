import { Component } from '../core/Component.js';
import { CarteProduit } from './CarteProduit.js';

// La liste de toutes les cartes (la grille)
export class ListeProduit extends Component {

    constructor(props) {
        super(props);
        // Une carte pour chaque image du tableau pictures
        this.carteProduits = props.pictures.map(
            picture => new CarteProduit({ ...picture, onChange: props.onChange })  // onQuelqueChose
        );
    }

    // La grille vide
    template() {
        return `<div class="liste_produits"></div>`;
    }

    // On met chaque carte dans la grille
    bindEvents(element) {
        for (const carte of this.carteProduits) {
            element.appendChild(carte.render());
        }
    }

    // Retrouve une carte grâce à son id
    trouver(id) {
        return this.carteProduits.find(carte => carte.id === id);
    }

    // Nombre total d'articles choisis
    nombreArticles() {
        return this.carteProduits.reduce((n, c) => n + c.quantite, 0);
    }

    // Somme totale : quantité x prix
    montantTotal() {
        return this.carteProduits.reduce((t, c) => t + c.quantite * c.prix, 0);
    }

    // Seulement les produits dont la quantité est supérieure à 0
    articlesChoisis() {
        return this.carteProduits.filter(carte => carte.quantite > 0);
    }
}