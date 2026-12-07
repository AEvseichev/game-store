class Cart {
    #items = []

    addItem(productId) {
        this.#validateProductId(productId)

        const item = this.#items.find((item) => {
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

        this.#items = this.#items.filter((item) => {
            return item.productId !== productId
        })
    }

    setQuantity(productId, quantity) {
        this.#validateProductId(productId)

        if (!Number.isInteger(quantity) || quantity < 0 || quantity > 99) {
            throw new Error("Quantity must be an integer between 0 and 99.")
        }

        if (quantity === 0) {
            this.removeItem(productId)
            return
        }

        const item = this.#items.find((item) => {
            return item.productId === productId
        })

        if (!item) {
            throw new Error(`Cart item "${productId}" was not found.`)
        }

        item.quantity = quantity
    }

    restore(rawItems, isKnownProduct) {
        this.#items = []

        if (!Array.isArray(rawItems)) {
            return
        }

        for (const item of rawItems) {
            if (item === null || typeof item !== "object") {
                continue
            }

            const { productId, quantity } = item

            if (
                typeof productId !== "string" ||
                productId.trim() === "" ||
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > 99
            ) {
                continue
            }

            if (!isKnownProduct(productId)) {
                continue
            }

            const existingItem = this.#items.find((cartItem) => {
                return cartItem.productId === productId
            })

            if (existingItem) {
                existingItem.quantity = Math.min(existingItem.quantity + quantity, 99)
            } else {
                this.#items.push({
                    productId,
                    quantity
                })
            }
        }
    }

    getItems() {
        return this.#items.map((item) => {
            return { ...item }
        })
    }

    getTotalQuantity() {
        return this.#items.reduce((total, item) => {
            return total + item.quantity
        }, 0)
    }

    #validateProductId(productId) {
        if (typeof productId !== "string" || productId.trim() === "") {
            throw new Error("Product ID must be a non-empty string.")
        }
    }
}

export default Cart
