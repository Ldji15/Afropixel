import { Component } from '../core/Component.js';

// Une carte = un produit (image, nom, prix, boutons + et -)
export class CarteProduit extends Component {

    constructor(props) {
        super(props);
        // Infos du produit
        this.id = props.id;
        this.nom = props.nom;
        this.prix = props.prix;
        this.categorie = props.categorie;
        this.url = props.url;

        this.state = { quantite: 0 };
    }

    // la liste et le panier lisent carte.quantite
    get quantite() {
        return this.state.quantite;  // dans listProduit, panier aussi 
    }

    // Le HTML de la carte
    template() {
        return `
            <div class="shape_carte_produit">
                <img class="image_produit" src="${this.url}" alt="${this.nom}">
                <div>${this.nom}</div>
                <div>${this.prix} CFA</div>
                <div class="div_actions">
                    <button type="button" data-action="retirer">−</button>
                    <output class="nbr_article">${this.state.quantite}</output>
                    <button type="button" data-action="ajouter">+</button>
                </div>
            </div>
        `;
    }

    // Un seul écouteur sur la racine
    bindEvents(element) {
        element.addEventListener('click', (event) => {
            const target = event.target.closest('[data-action]');
            if (!target || !element.contains(target)) return;

            if (target.dataset.action === 'ajouter') {
                this.setState(({ quantite }) => ({ quantite: quantite + 1 }));
            } else if (target.dataset.action === 'retirer' && this.state.quantite > 0) {
                this.setState(({ quantite }) => ({ quantite: quantite - 1 })); 
            }

            // On prévient la liste que la quantité a changé
            this.props.onChange?.();
        });
    }
}