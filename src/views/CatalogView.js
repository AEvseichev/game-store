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
        this.#searchInput.addEventListener("input", (event) => {
            handler(event.target.value)
        })
    }

    onAddToCart(handler) {
        this.#container.addEventListener("click", (event) => {
            const button = event.target.closest('[data-action="add-to-cart"]')

            if (!button || !this.#container.contains(button)) {
                return
            }

            handler(button.dataset.productId)
        })
    }

    getSearchQuery() {
        return this.#searchInput.value
    }

    renderLoading() {
        this.#searchInput.disabled = true
        this.#container.setAttribute("aria-busy", "true")

        this.#renderMessage("Загружаем настольные игры…")
    }

    renderError() {
        this.#searchInput.disabled = true
        this.#container.setAttribute("aria-busy", "false")

        this.#renderMessage("Не удалось загрузить каталог. Попробуйте обновить страницу.", true)
    }

    render(products) {
        this.#searchInput.disabled = false
        this.#container.setAttribute("aria-busy", "false")

        if (products.length === 0) {
            this.#renderMessage("Игры не найдены. Попробуйте другое название.")
            return
        }

        const fragment = document.createDocumentFragment()

        for (const product of products) {
            fragment.appendChild(createProductCard(product))
        }

        this.#container.replaceChildren(fragment)
    }

    #renderMessage(text, isError = false) {
        const message = document.createElement("p")
        message.classList.add("catalog__message")
        message.textContent = text

        if (isError) {
            message.classList.add("catalog__message--error")
            message.setAttribute("role", "alert")
        } else {
            message.setAttribute("role", "status")
        }

        this.#container.replaceChildren(message)
    }
}

export default CatalogView
