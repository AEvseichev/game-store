class ShopPresenter {
    #productService
    #catalogView

    constructor({ productService, catalogView }) {
        this.#productService = productService
        this.#catalogView = catalogView
    }

    async init() {
        await this.#productService.load()

        const products = this.#productService.getAll()

        this.#catalogView.render(products)
    }
}

export default ShopPresenter