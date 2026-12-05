const normalizeSearchText = text => {
    return text
        .trim()
        .toLocaleLowerCase("ru")
        .replaceAll("ё", "е")
}

class ShopPresenter {
    #productService
    #catalogView

    constructor({ productService, catalogView }) {
        this.#productService = productService
        this.#catalogView = catalogView
    }

    async init() {
        await this.#productService.load()

        this.#catalogView.onSearch(query => {
            this.#filterProducts(query)
        })

        this.#filterProducts("")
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
}

export default ShopPresenter