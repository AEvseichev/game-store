const normalizeSearchText = text => {
    return text
        .trim()
        .toLocaleLowerCase("ru")
        .replaceAll("ё", "е")
}

class ShopPresenter {
    #productService
    #catalogView
    #cart
    #cartView

    constructor({ productService, catalogView, cart, cartView }) {
        this.#productService = productService
        this.#catalogView = catalogView
        this.#cart = cart
        this.#cartView = cartView
    }

    async init() {
        await this.#productService.load()

        this.#catalogView.onSearch(query => {
            this.#filterProducts(query)
        })

        this.#catalogView.onAddToCart(productId => {
            this.#addToCart(productId)
        })

        this.#filterProducts("")
        this.#updateCartCount()
    }

    #filterProducts(query) {
        const normalizedQuery = normalizeSearchText(query)

        const products = this.#productService.getAll()

        const filteredProducts = products.filter(product => {
            const normalizedName = normalizeSearchText(product.name)

            return normalizedName.includes(normalizedQuery)
        })

        this.#catalogView.render(filteredProducts)
    }

    #addToCart(productId) {
        const product = this.#productService.getById(productId)

        if (!product) {
            console.warn(`Product "${productId}" was not found.`)
            return
        }

        this.#cart.addItem(productId)
        this.#updateCartCount()
    }

    #updateCartCount() {
        this.#cartView.renderCount(
            this.#cart.getTotalQuantity()
        )
    }
}

export default ShopPresenter