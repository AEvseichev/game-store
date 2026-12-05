import createProductCard from "./createProductCard.js"

class CatalogView {
    #container 
    
    constructor(container) {
        if (!(container instanceof HTMLElement)) {
            throw new Error("Catalog not found")
        }

        this.#container = container
    }

    render(products) {
        const fragment = document.createDocumentFragment()

        for (const product of products) {
            fragment.appendChild(createProductCard(product))
        }

        this.#container.replaceChildren(fragment)
    }
}

export default CatalogView