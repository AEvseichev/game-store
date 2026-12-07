class CartView {
    #counter

    constructor({ counter }) {
        if (!(counter instanceof HTMLElement)) {
            throw new Error("Cart counter was not found.")
        }

        this.#counter = counter
    }

    renderCount(quantity) {
        this.#counter.textContent = String(quantity)
    }
}

export default CartView