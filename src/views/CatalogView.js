import createProductCard from "./createProductCard.js"

class CatalogView {
    #container
    #searchInput

    constructor({ container, searchInput }) {
        if (!(container instanceof HTMLElement)) {
            throw new Error("Catalog container was not found.")
        }

        if (!(searchInput instanceof HTMLInputElement)) {
            throw new Error("Search input was not found.")
        }

        this.#container = container
        this.#searchInput = searchInput
    }

    onSearch(handler) {
        this.#searchInput.addEventListener("input", event => {
            handler(event.target.value)
        })
    }

    render(products) {
        const fragment = document.createDocumentFragment()

        if (products.length === 0) {
            const message = document.createElement("p")
            message.classList.add("catalog__empty")
            message.textContent = "Игры не найдены. Попробуйте другое название."

            fragment.appendChild(message)
        } else {
            for (const product of products) {
                fragment.appendChild(createProductCard(product))
            }
        }

        this.#container.replaceChildren(fragment)
    }
}

export default CatalogView