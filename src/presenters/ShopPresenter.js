const normalizeSearchText = (text) => {
    return text.trim().toLocaleLowerCase("ru").replaceAll("ё", "е")
}

class ShopPresenter {
    #productService
    #catalogView
    #cart
    #cartView
    #storageService

    constructor({ productService, catalogView, cart, cartView, storageService }) {
        this.#productService = productService
        this.#catalogView = catalogView
        this.#cart = cart
        this.#cartView = cartView
        this.#storageService = storageService
    }

    async init() {
        this.#catalogView.renderLoading()

        try {
            await this.#productService.load()
        } catch (error) {
            this.#catalogView.renderError()
            throw error
        }

        const savedCart = this.#storageService.loadCart()

        this.#cart.restore(savedCart, (productId) => {
            return this.#productService.getById(productId) !== undefined
        })

        this.#catalogView.onSearch((query) => {
            this.#filterProducts(query)
        })

        this.#catalogView.onAddToCart((productId) => {
            this.#addToCart(productId)
        })

        this.#cartView.onOpen(() => {
            this.#cartView.open()
        })

        this.#cartView.onAction(({ action, productId }) => {
            this.#handleCartAction(action, productId)
        })

        this.#filterProducts(this.#catalogView.getSearchQuery())

        this.#renderCart()
    }

    #filterProducts(query) {
        const normalizedQuery = normalizeSearchText(query)
        const products = this.#productService.getAll()

        const filteredProducts = products.filter((product) => {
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
        this.#saveAndRenderCart()
    }

    #handleCartAction(action, productId) {
        const item = this.#cart.getItems().find((item) => {
            return item.productId === productId
        })

        if (!item) {
            return
        }

        switch (action) {
            case "increase":
                if (item.quantity >= 99) {
                    return
                }

                this.#cart.setQuantity(productId, item.quantity + 1)
                break

            case "decrease":
                this.#cart.setQuantity(productId, item.quantity - 1)
                break

            case "remove":
                this.#cart.removeItem(productId)
                break

            default:
                return
        }

        this.#saveAndRenderCart()
    }

    #saveAndRenderCart() {
        this.#storageService.saveCart(this.#cart.getItems())

        this.#renderCart()
    }

    #renderCart() {
        const items = this.#cart.getItems().map((item) => {
            const product = this.#productService.getById(item.productId)

            if (!product) {
                throw new Error(`Cart product "${item.productId}" was not found.`)
            }

            return {
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                subtotal: product.price * item.quantity
            }
        })

        const totalPrice = items.reduce((total, item) => {
            return total + item.subtotal
        }, 0)

        this.#cartView.render({
            items,
            totalQuantity: this.#cart.getTotalQuantity(),
            totalPrice
        })
    }
}

export default ShopPresenter
