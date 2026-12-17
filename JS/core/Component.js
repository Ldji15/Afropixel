// Classe de base 
export class Component {

    constructor(props = {}) {
        this.props = props;   // infos reçues de l'extérieur
        this.state = {};      // données qui changent ( on verra dans setState)
        this.element = null;  // l'élément HTML du composant
    }

    // À redéfinir dans chaque composant (par force)
    template() {
        throw new Error(`${this.constructor.name} doit definir template()`);
    }

    // À redéfinir si besoin ( donc pas obligatoire pour tous)
    bindEvents(element) {}

    // Transforme le texte de template() en HTML
    render() {

        const wrapper = document.createElement("template");
        wrapper.innerHTML = this.template().trim();

        // Un composant doit avoir un seul élément racine
        if (wrapper.content.childElementCount !== 1) {
            throw new Error(`${this.constructor.name} : template() doit avoir un seul élément racine`);
        }

        this.element = wrapper.content.firstElementChild;
        this.bindEvents(this.element);  

        return this.element;
    }

    // Met le composant dans la page à l'intérieur d'un conteneur
    mount(container) {
        container.appendChild(this.render());
    }

    // Redessine le composant à la mm place
    update() {
        if (!this.element) return;
        const oldElement = this.element;
        oldElement.replaceWith(this.render());
    }

    // Change l'etat puis redessine ( elle accepte un onjet ou une fonction)
    setState(partial) {
        const changes = typeof partial === 'function' ? partial(this.state) : partial;
        this.state = { ...this.state, ...changes };
        this.update();
    }
}