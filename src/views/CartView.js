import formatPrice from "../utility/formatterPrice.js"

class CartView {
    #counter
    #openButton
    #dialog
    #itemsContainer
    #total

    constructor({ counter, openButton, dialog }) {
        if (!(counter instanceof HTMLElement)) {
            throw new Error("Cart counter was not found.")
        }

        if (!(openButton instanceof HTMLButtonElement)) {
            throw new Error("Cart button was not found.")
        }

        if (!(dialog instanceof HTMLDialogElement)) {
            throw new Error("Cart dialog was not found.")
        }

        this.#counter = counter
        this.#openButton = openButton
        this.#dialog = dialog

        this.#itemsContainer = dialog.querySelector("#cart-items")
        this.#total = dialog.querySelector("#cart-total")

        if (!this.#itemsContainer || !this.#total) {
            throw new Error("Cart content elements were not found.")
        }
    }

    onOpen(handler) {
        this.#openButton.addEventListener("click", handler)
    }

    onAction(handler) {
        this.#itemsContainer.addEventListener("click", (event) => {
            const button = event.target.closest("button[data-action]")

            if (!button || !this.#itemsContainer.contains(button) || button.disabled) {
                return
            }

            handler({
                action: button.dataset.action,
                productId: button.dataset.productId
            })
        })
    }

    open() {
        if (!this.#dialog.open) {
            this.#dialog.showModal()
        }
    }

    render({ items, totalQuantity, totalPrice }) {
        const focusState = this.#getFocusState()

        this.#counter.textContent = String(totalQuantity)
        this.#total.textContent = formatPrice(totalPrice)

        const fragment = document.createDocumentFragment()

        if (items.length === 0) {
            const message = document.createElement("li")
            message.textContent = "Корзина пока пуста"

            fragment.appendChild(message)
        }

        for (const item of items) {
            fragment.appendChild(this.#createItem(item))
        }

        this.#itemsContainer.replaceChildren(fragment)
        this.#restoreFocus(focusState)
    }

    #createItem(item) {
        const element = document.createElement("li")
        element.classList.add("cart__item")
        element.dataset.productId = item.productId

        const name = document.createElement("h3")
        name.classList.add("cart__item-name")
        name.textContent = item.name

        const details = document.createElement("p")
        details.textContent = `${item.quantity} шт. × ${formatPrice(item.price)}`

        const controls = document.createElement("div")
        controls.classList.add("cart__controls")

        const decreaseButton = this.#createActionButton({
            text: "−",
            action: "decrease",
            item,
            label: `Уменьшить количество: ${item.name}`
        })

        const quantity = document.createElement("span")
        quantity.textContent = String(item.quantity)

        const increaseButton = this.#createActionButton({
            text: "+",
            action: "increase",
            item,
            label: `Увеличить количество: ${item.name}`
        })

        increaseButton.disabled = item.quantity >= 99

        const removeButton = this.#createActionButton({
            text: "Удалить",
            action: "remove",
            item,
            label: `Удалить из корзины: ${item.name}`
        })

        controls.append(decreaseButton, quantity, increaseButton, removeButton)

        const subtotal = document.createElement("strong")
        subtotal.textContent = formatPrice(item.subtotal)

        element.append(name, details, controls, subtotal)

        return element
    }

    #createActionButton({ text, action, item, label }) {
        const button = document.createElement("button")

        button.classList.add("cart__action")
        button.type = "button"
        button.textContent = text
        button.dataset.action = action
        button.dataset.productId = item.productId
        button.setAttribute("aria-label", label)

        return button
    }

    #getFocusState() {
        const activeElement = document.activeElement

        if (
            !(activeElement instanceof HTMLButtonElement) ||
            !this.#itemsContainer.contains(activeElement)
        ) {
            return null
        }

        const rows = [...this.#itemsContainer.children]
        const activeRow = activeElement.closest(".cart__item")

        return {
            productId: activeElement.dataset.productId,
            action: activeElement.dataset.action,
            rowIndex: rows.indexOf(activeRow)
        }
    }

    #restoreFocus(focusState) {
        if (!focusState || !this.#dialog.open) {
            return
        }

        const rows = [...this.#itemsContainer.children]

        const matchingRow = rows.find((row) => {
            return row.dataset.productId === focusState.productId
        })

        const fallbackRow = rows[Math.min(focusState.rowIndex, rows.length - 1)]

        const targetRow = matchingRow ?? fallbackRow

        const buttons = targetRow ? [...targetRow.querySelectorAll("button")] : []

        const targetButton =
            buttons.find((button) => {
                return button.dataset.action === focusState.action && !button.disabled
            }) ?? buttons.find((button) => !button.disabled)

        const closeButton = this.#dialog.querySelector(".cart__close")

        if (targetButton) {
            targetButton.focus()
        } else {
            closeButton.focus()
        }
    }
}

export default CartView
