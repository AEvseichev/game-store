class Cart {
    #items = []

    addItem(productId) {
        this.#validateProductId(productId)

        const item = this.#items.find(item => {
            return item.productId === productId
        })

        if (item) {
            if (item.quantity < 99) {
                item.quantity += 1
            }

            return
        }

        this.#items.push({
            productId,
            quantity: 1
        })
    }

    removeItem(productId) {
        this.#validateProductId(productId)

        this.#items = this.#items.filter(item => {
            return item.productId !== productId
        })
    }

    setQuantity(productId, quantity) {
        this.#validateProductId(productId)

        if (
            !Number.isInteger(quantity) ||
            quantity < 0 ||
            quantity > 99
        ) {
            throw new Error(
                "Quantity must be an integer between 0 and 99."
            )
        }

        if (quantity === 0) {
            this.removeItem(productId)
            return
        }

        const item = this.#items.find(item => {
            return item.productId === productId
        })

        if (!item) {
            throw new Error(`Cart item "${productId}" was not found.`)
        }

        item.quantity = quantity
    }

    getItems() {
        return this.#items.map(item => {
            return { ...item }
        })
    }

    getTotalQuantity() {
        return this.#items.reduce((total, item) => {
            return total + item.quantity
        }, 0)
    }

    #validateProductId(productId) {
        if (
            typeof productId !== "string" ||
            productId.trim() === ""
        ) {
            throw new Error("Product ID must be a non-empty string.")
        }
    }
}

export default Cart